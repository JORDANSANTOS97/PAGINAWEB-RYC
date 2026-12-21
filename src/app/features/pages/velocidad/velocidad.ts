import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { waLink } from '../../../core/utils/whatsapp';
import { Icon } from '../../../shared/ui/icon/icon';
import { PageHero } from '../../../shared/ui/page-hero/page-hero';

const DOWNLOAD_URL = 'https://speed.cloudflare.com/__down?bytes=';
const UPLOAD_URL = 'https://speed.cloudflare.com/__up';
const MIB = 1024 * 1024;

const DOWNLOAD_WINDOW_BYTES = 100 * MIB;
const DOWNLOAD_WINDOW_MS = 12_000;
const DOWNLOAD_WARMUP_MS = 600;
const LOAD_DOWNLOAD_BYTES = 20 * MIB;
const UPLOAD_CHUNK_BYTES = MIB;
const UPLOAD_WINDOW_MS = 6_000;
const UPLOAD_MAX_CHUNKS = 32;
const LATENCY_SAMPLES = 14;
const LATENCY_LOAD_SAMPLES = 10;
const PROGRESS_INTERVAL_MS = 150;
const PROBE_TIMEOUT_MS = 5_000;

const DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
};

type Phase = 'idle' | 'latency' | 'download' | 'upload' | 'done' | 'cancelled' | 'error';

interface ChartPoint {
  x: number;
  y: number;
  type: 'download' | 'upload';
}

interface SpeedResult {
  avg: number;
  max: number;
  samples: number[];
}

function dateLabel(date: Date): string {
  const text = date.toLocaleDateString('es-CO', DATE_OPTIONS);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function delay(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const id = setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(id);
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal.addEventListener('abort', onAbort, { once: true });
  });
}

const READINGS = [
  {
    name: 'Descarga',
    unit: 'Mbps',
    text: 'Velocidad con la que recibes contenido: páginas web, video, descargas y actualizaciones.',
  },
  {
    name: 'Carga',
    unit: 'Mbps',
    text: 'Velocidad con la que envías datos: videollamadas, archivos, copias de respaldo y juegos en línea.',
  },
  {
    name: 'Latencia',
    unit: 'ms',
    text: 'Tiempo que tarda la conexión en responder. Menos milisegundos significan una experiencia más ágil.',
  },
] as const;

const TIPS = [
  'Conéctate por cable de red o, si usas Wi-Fi, colócate cerca del router y prefiere la banda de 5 GHz.',
  'Cierra descargas, actualizaciones, streaming y videollamadas mientras realizas la prueba.',
  'Desactiva temporalmente VPN, proxies o bloqueadores que puedan alterar la medición.',
  'Repite la prueba dos o tres veces en distintos horarios y compara los resultados.',
  'La velocidad puede variar según el dispositivo, el navegador y la red Wi-Fi de tu hogar.',
] as const;

@Component({
  selector: 'app-velocidad',
  imports: [RouterLink, Icon, PageHero],
  templateUrl: './velocidad.html',
  styleUrl: './velocidad.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Velocidad {
  // Estado del test
  protected readonly now = signal(dateLabel(new Date()));
  protected readonly phase = signal<Phase>('idle');
  private readonly liveMbps = signal<number | null>(null);
  private readonly progress = signal(0);
  private readonly errorMessage = signal<string | null>(null);

  // Resultados medidos (todos reales, sin valores inventados)
  private readonly idleLatency = signal<number | null>(null);
  private readonly loadedLatency = signal<number | null>(null);
  private readonly latencySamples = signal<number[]>([]);
  private readonly failedProbes = signal(0);
  private readonly totalProbes = signal(0);
  private readonly downloadAvg = signal<number | null>(null);
  private readonly downloadMax = signal<number | null>(null);
  private readonly downloadSamples = signal<number[]>([]);
  private readonly uploadAvg = signal<number | null>(null);
  private readonly uploadMax = signal<number | null>(null);
  private readonly uploadSamples = signal<number[]>([]);

  // Estado interno
  private abortController: AbortController | null = null;
  private runId = 0;
  private clockId: ReturnType<typeof setInterval> | null = null;

  protected readonly readings = computed(() => READINGS);
  protected readonly tipsList = computed(() => TIPS);

  protected readonly reportUrl = waLink(
    'Hola, hice el test de velocidad y no coincide con la velocidad de mi plan contratado. Quiero reportar una falla:',
  );

  constructor() {
    afterNextRender(() => {
      this.startClock();
    });

    inject(DestroyRef).onDestroy(() => {
      this.runId += 1;
      this.abortController?.abort();
      if (this.clockId !== null) {
        clearInterval(this.clockId);
        this.clockId = null;
      }
    });
  }

  // Computed públicos de estado
  protected readonly done = computed(() => this.phase() === 'done');
  protected readonly running = computed(
    () => this.phase() === 'latency' || this.phase() === 'download' || this.phase() === 'upload',
  );
  protected readonly progressPercent = computed(() =>
    Math.round(Math.min(1, Math.max(0, this.progress())) * 100),
  );

  // Jitter real: media de las diferencias absolutas entre muestras consecutivas de latencia
  protected readonly jitterMs = computed<number | null>(() => {
    const samples = this.latencySamples();
    if (samples.length < 2) return null;
    let sum = 0;
    for (let i = 1; i < samples.length; i += 1) {
      sum += Math.abs(samples[i] - samples[i - 1]);
    }
    return sum / (samples.length - 1);
  });

  // Pérdida de paquetes real: sondas fallidas o expiradas sobre el total
  protected readonly packetLoss = computed<number | null>(() => {
    const total = this.totalProbes();
    if (total === 0) return null;
    return (this.failedProbes() / total) * 100;
  });

  // Presentación
  protected readonly latencyDisplay = computed(() => this.formatInteger(this.idleLatency()));
  protected readonly loadLatencyDisplay = computed(() => this.formatInteger(this.loadedLatency()));
  protected readonly jitterDisplay = computed(() => {
    const value = this.jitterMs();
    return value === null ? '—' : (Math.round(value * 10) / 10).toString();
  });
  protected readonly packetLossDisplay = computed(() => {
    const value = this.packetLoss();
    return value === null ? '—' : value.toFixed(1);
  });
  protected readonly maxDownload = computed(() => this.formatSpeed(this.downloadMax()));
  protected readonly avgDownload = computed(() => this.formatSpeed(this.downloadAvg()));
  protected readonly maxUpload = computed(() => this.formatSpeed(this.uploadMax()));
  protected readonly avgUpload = computed(() => this.formatSpeed(this.uploadAvg()));
  protected readonly downloadDisplay = computed(() => this.formatSpeed(this.downloadAvg()));
  protected readonly uploadDisplay = computed(() => this.formatSpeed(this.uploadAvg()));

  // Estabilidad real: variación de la velocidad + jitter + pérdida
  protected readonly stabilityPercent = computed(() => {
    const avg = this.downloadAvg();
    if (avg === null || avg <= 0) return 0;
    const cv = this.stdDev(this.downloadSamples()) / avg;
    const cvScore = Math.max(0, Math.min(1, 1 - cv));

    const jitter = this.jitterMs();
    const jitterScore =
      jitter === null ? 1 : jitter < 15 ? 1 : jitter < 30 ? 0.85 : jitter < 60 ? 0.6 : jitter < 120 ? 0.35 : 0.15;

    const loss = this.packetLoss();
    const lossScore = loss === null ? 1 : loss === 0 ? 1 : loss < 1 ? 0.8 : loss < 5 ? 0.5 : 0.2;

    return Math.round((cvScore * 0.4 + jitterScore * 0.35 + lossScore * 0.25) * 100);
  });

  protected readonly stabilityClass = computed(() => {
    const s = this.stabilityPercent();
    if (s >= 80) return 'good';
    if (s >= 60) return 'moderate';
    return 'bad';
  });

  protected readonly stabilityText = computed(() => {
    const s = this.stabilityPercent();
    if (s >= 80) return 'Excelente';
    if (s >= 60) return 'Buena';
    if (s >= 40) return 'Moderada';
    return 'Deficiente';
  });

  // Gráfica: escala dinámica según el pico real observado
  protected readonly chartMax = computed(() => {
    const peak = [...this.downloadSamples(), ...this.uploadSamples()].reduce(
      (max, value) => Math.max(max, value),
      0,
    );
    return this.niceCeil(peak);
  });

  protected readonly flowPoints = computed<ChartPoint[]>(() => {
    const max = this.chartMax();
    return [
      ...this.toBand(this.downloadSamples(), max, 8, 188, 'download'),
      ...this.toBand(this.uploadSamples(), max, 212, 392, 'upload'),
    ];
  });

  protected readonly downloadPath = computed(() =>
    this.buildPath(this.flowPoints().filter((p) => p.type === 'download')),
  );
  protected readonly uploadPath = computed(() =>
    this.buildPath(this.flowPoints().filter((p) => p.type === 'upload')),
  );

  protected readonly networkIssues = computed(() => {
    const issues: string[] = [];
    const dl = this.downloadAvg();
    const ul = this.uploadAvg();
    const lat = this.idleLatency();
    const jit = this.jitterMs();
    const loss = this.packetLoss();

    if (dl !== null && dl < 10) issues.push('Posibles dificultades con archivos adjuntos grandes');
    if (lat !== null && lat > 100) issues.push('Navegación con ralentizaciones');
    if (jit !== null && jit > 25) issues.push('Streaming de música posible con interrupciones');
    if (dl !== null && dl < 5) issues.push('Vídeos entrecortados o calidad muy baja');
    if (jit !== null && jit > 40) issues.push('Interrupciones frecuentes de audio/vídeo');
    if (ul !== null && ul < 1) issues.push('Transferencias muy lentas o fallos frecuentes');
    if (loss !== null && loss > 1) issues.push('Pérdida de paquetes detectada en la prueba');
    if (lat !== null && lat > 150) issues.push('Latencia significativa, experiencia de juego degradada');

    return issues;
  });

  protected readonly statusText = computed(() => {
    switch (this.phase()) {
      case 'idle':
        return 'Pulsa «Iniciar test» para medir tu conexión.';
      case 'latency':
        return 'Midiendo latencia y pérdida de paquetes…';
      case 'download':
        return `Midiendo descarga… ${this.formatSpeed(this.liveMbps())} Mbps`;
      case 'upload':
        return `Midiendo carga… ${this.formatSpeed(this.liveMbps())} Mbps`;
      case 'done':
        return 'Test completado. Puedes repetirlo cuando quieras.';
      case 'cancelled':
        return 'Test cancelado. Puedes iniciarlo de nuevo cuando quieras.';
      default:
        return (
          this.errorMessage() ??
          'No pudimos completar el test. Revisa tu conexión e inténtalo de nuevo.'
        );
    }
  });

  protected async start(): Promise<void> {
    if (this.running()) {
      return;
    }

    const controller = new AbortController();
    this.abortController = controller;
    const runId = (this.runId += 1);
    this.resetResults();
    this.phase.set('latency');

    try {
      // 1) Latencia en reposo + pérdida de paquetes real
      const latency = await this.measureLatency(controller.signal);
      if (runId !== this.runId || controller.signal.aborted) return;
      this.idleLatency.set(latency.median);
      this.latencySamples.set(latency.samples);
      this.failedProbes.set(latency.failed);
      this.totalProbes.set(latency.total);
      this.progress.set(0.12);

      // 2) Latencia bajo carga real (bufferbloat) con descarga en segundo plano
      const loaded = await this.measureLoadedLatency(controller.signal);
      if (runId !== this.runId || controller.signal.aborted) return;
      this.loadedLatency.set(loaded);
      this.progress.set(0.18);

      // 3) Descarga real con muestreo de velocidad instantánea
      this.phase.set('download');
      const download = await this.measureDownload(controller.signal, (mbps, fraction) => {
        if (runId !== this.runId) return;
        this.liveMbps.set(mbps);
        this.progress.set(0.18 + fraction * 0.42);
      });
      if (runId !== this.runId || controller.signal.aborted) return;
      this.downloadAvg.set(download.avg);
      this.downloadMax.set(download.max);
      this.downloadSamples.set(download.samples);
      this.liveMbps.set(null);
      this.progress.set(0.6);

      // 4) Carga real con muestreo de velocidad instantánea
      this.phase.set('upload');
      const upload = await this.measureUpload(controller.signal, (mbps, fraction) => {
        if (runId !== this.runId) return;
        this.liveMbps.set(mbps);
        this.progress.set(0.6 + fraction * 0.38);
      });
      if (runId !== this.runId || controller.signal.aborted) return;
      this.uploadAvg.set(upload.avg);
      this.uploadMax.set(upload.max);
      this.uploadSamples.set(upload.samples);
      this.liveMbps.set(null);
      this.progress.set(1);

      this.phase.set('done');
    } catch (error) {
      if (runId !== this.runId) return;
      this.liveMbps.set(null);
      this.progress.set(0);
      if (controller.signal.aborted) {
        this.phase.set('cancelled');
        return;
      }
      console.warn('[Test de velocidad]', error);
      this.errorMessage.set(
        'No pudimos completar el test. Revisa tu conexión a internet e inténtalo de nuevo.',
      );
      this.phase.set('error');
    }
  }

  protected cancel(): void {
    if (this.running()) {
      this.abortController?.abort();
    }
  }

  private startClock(): void {
    this.now.set(dateLabel(new Date()));
    this.clockId = setInterval(() => this.now.set(dateLabel(new Date())), 1000);
  }

  private resetResults(): void {
    this.errorMessage.set(null);
    this.idleLatency.set(null);
    this.loadedLatency.set(null);
    this.latencySamples.set([]);
    this.failedProbes.set(0);
    this.totalProbes.set(0);
    this.downloadAvg.set(null);
    this.downloadMax.set(null);
    this.downloadSamples.set([]);
    this.uploadAvg.set(null);
    this.uploadMax.set(null);
    this.uploadSamples.set([]);
    this.liveMbps.set(null);
    this.progress.set(0);
  }

  private formatSpeed(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return '—';
    return value >= 100 ? value.toFixed(0) : value.toFixed(1);
  }

  private formatInteger(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return '—';
    return Math.round(value).toString();
  }

  private rateMbps(bytes: number, elapsedMs: number): number {
    if (bytes <= 0 || elapsedMs <= 0) return 0;
    return (bytes * 8) / (elapsedMs / 1000) / 1_000_000;
  }

  private stdDev(values: number[]): number {
    if (values.length < 2) return 0;
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length;
    return Math.sqrt(variance);
  }

  private niceCeil(value: number): number {
    if (value <= 0) return 10;
    const exp = Math.floor(Math.log10(value));
    const base = Math.pow(10, exp);
    const n = value / base;
    const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
    return step * base;
  }

  private toBand(
    values: number[],
    max: number,
    x0: number,
    x1: number,
    type: 'download' | 'upload',
  ): ChartPoint[] {
    if (values.length === 0) return [];
    const width = x1 - x0;
    return values.map((value, index) => ({
      x: values.length === 1 ? x0 : x0 + (index / (values.length - 1)) * width,
      y: Math.max(0, Math.min(100, 100 - (value / max) * 100)),
      type,
    }));
  }

  private buildPath(points: ChartPoint[]): string {
    if (points.length === 0) return '';
    if (points.length === 1) {
      return `M ${points[0].x} ${points[0].y} L ${points[0].x} ${points[0].y}`;
    }
    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i += 1) {
      path += ` L ${points[i].x} ${points[i].y}`;
    }
    return path;
  }

  /** Sonda con timeout propio; cuenta como pérdida si falla o expira. */
  private async probe(url: string, signal: AbortSignal): Promise<number> {
    const controller = new AbortController();
    const onAbort = () => controller.abort();
    signal.addEventListener('abort', onAbort, { once: true });
    const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
    const startedAt = performance.now();
    try {
      const response = await fetch(url, { cache: 'no-store', signal: controller.signal });
      if (!response.ok) {
        throw new Error(`Respuesta HTTP ${response.status}`);
      }
      await response.arrayBuffer();
      return performance.now() - startedAt;
    } finally {
      clearTimeout(timer);
      signal.removeEventListener('abort', onAbort);
    }
  }

  /** Latencia en reposo + jitter (derivado) + pérdida de paquetes real. */
  private async measureLatency(
    signal: AbortSignal,
  ): Promise<{ median: number; samples: number[]; failed: number; total: number }> {
    // Calentamiento de conexión (no se cuenta en las métricas)
    try {
      await this.probe(`${DOWNLOAD_URL}0&w=${Date.now()}`, signal);
    } catch (error) {
      if (signal.aborted) throw error;
    }

    const samples: number[] = [];
    let failed = 0;
    let total = 0;

    for (let index = 0; index < LATENCY_SAMPLES; index += 1) {
      if (signal.aborted) break;
      total += 1;
      try {
        const ms = await this.probe(`${DOWNLOAD_URL}0&n=${index}-${Date.now()}`, signal);
        samples.push(ms);
      } catch (error) {
        if (signal.aborted) throw error;
        failed += 1;
      }
    }

    const medianValue = median(samples);
    return {
      median: Math.max(1, Math.round(medianValue ?? 0)),
      samples,
      failed,
      total,
    };
  }

  /**
   * Latencia bajo carga real: se inicia una descarga en segundo plano y se
   * miden sondas de latencia mientras la conexión está saturada.
   */
  private async measureLoadedLatency(signal: AbortSignal): Promise<number | null> {
    const loadController = new AbortController();
    const linkAbort = () => loadController.abort();
    signal.addEventListener('abort', linkAbort, { once: true });

    const background = (async () => {
      try {
        const response = await fetch(`${DOWNLOAD_URL}${LOAD_DOWNLOAD_BYTES}&load=${Date.now()}`, {
          cache: 'no-store',
          signal: loadController.signal,
        });
        if (!response.ok || !response.body) return;
        const reader = response.body.getReader();
        try {
          while (true) {
            const { done } = await reader.read();
            if (done) break;
          }
        } finally {
          reader.releaseLock();
        }
      } catch {
        // Descarga cancelada al terminar las sondas: comportamiento esperado.
      }
    })();

    // Dejar que la carga se estabilice antes de medir.
    try {
      await delay(500, loadController.signal);
    } catch {
      // Si se canceló, seguimos con lo que haya.
    }

    const samples: number[] = [];
    for (let index = 0; index < LATENCY_LOAD_SAMPLES; index += 1) {
      if (signal.aborted) break;
      try {
        samples.push(await this.probe(`${DOWNLOAD_URL}0&l=${index}-${Date.now()}`, signal));
      } catch (error) {
        if (signal.aborted) throw error;
      }
    }

    loadController.abort();
    await background.catch(() => undefined);
    signal.removeEventListener('abort', linkAbort);

    const value = median(samples);
    return value === null ? null : Math.max(1, Math.round(value));
  }

  /** Descarga real con muestreo de velocidad instantánea por ventana. */
  private async measureDownload(
    signal: AbortSignal,
    onProgress: (mbps: number, fraction: number) => void,
  ): Promise<SpeedResult> {
    const response = await fetch(`${DOWNLOAD_URL}${DOWNLOAD_WINDOW_BYTES}&t=${Date.now()}`, {
      cache: 'no-store',
      signal,
    });
    if (!response.ok || !response.body) {
      throw new Error(`Respuesta HTTP ${response.status}`);
    }

    const reader = response.body.getReader();
    const startedAt = performance.now();
    let bytes = 0;
    let warmupEnd = -1;
    let warmupBytes = 0;
    let prevBytes = 0;
    let prevTime = 0;
    let lastTick = 0;
    const samples: number[] = [];

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done || signal.aborted) break;
        if (!value) continue;

        bytes += value.byteLength;
        const elapsed = performance.now() - startedAt;

        if (warmupEnd < 0 && elapsed >= DOWNLOAD_WARMUP_MS) {
          warmupEnd = elapsed;
          warmupBytes = bytes;
          prevBytes = bytes;
          prevTime = elapsed;
        }

        if (warmupEnd >= 0 && elapsed - lastTick >= PROGRESS_INTERVAL_MS) {
          lastTick = elapsed;
          const inst = this.rateMbps(bytes - prevBytes, elapsed - prevTime);
          prevBytes = bytes;
          prevTime = elapsed;
          if (inst > 0 && Number.isFinite(inst)) samples.push(inst);
          const fraction = Math.min(
            1,
            (elapsed - warmupEnd) / Math.max(1, DOWNLOAD_WINDOW_MS - DOWNLOAD_WARMUP_MS),
          );
          onProgress(inst, fraction);
        }

        if (elapsed >= DOWNLOAD_WINDOW_MS) {
          await reader.cancel();
          break;
        }
      }
    } finally {
      reader.releaseLock();
    }

    const totalMs = performance.now() - startedAt;
    const measuredBytes = warmupEnd >= 0 ? bytes - warmupBytes : bytes;
    const measuredMs = warmupEnd >= 0 ? totalMs - warmupEnd : totalMs;
    const avg = this.rateMbps(measuredBytes, measuredMs);
    const max = samples.length > 0 ? Math.max(...samples) : avg;
    onProgress(avg, 1);
    return { avg, max, samples };
  }

  /** Carga real con muestreo de velocidad instantánea por bloque enviado. */
  private async measureUpload(
    signal: AbortSignal,
    onProgress: (mbps: number, fraction: number) => void,
  ): Promise<SpeedResult> {
    const payload = this.createUploadPayload();
    const payloadSize = UPLOAD_CHUNK_BYTES;
    const startedAt = performance.now();
    let chunks = 0;
    let prevBytes = 0;
    let prevTime = startedAt;
    const samples: number[] = [];

    while (chunks < UPLOAD_MAX_CHUNKS) {
      if (signal.aborted) break;

      const response = await fetch(`${UPLOAD_URL}?t=${Date.now()}-${chunks}`, {
        method: 'POST',
        cache: 'no-store',
        signal,
        headers: { 'Content-Type': 'application/octet-stream' },
        body: payload,
      });
      if (!response.ok) {
        throw new Error(`Respuesta HTTP ${response.status}`);
      }
      await response.arrayBuffer();
      chunks += 1;

      const now = performance.now();
      const bytes = chunks * payloadSize;
      const inst = this.rateMbps(bytes - prevBytes, now - prevTime);
      prevBytes = bytes;
      prevTime = now;
      if (inst > 0 && Number.isFinite(inst)) samples.push(inst);

      const elapsed = now - startedAt;
      onProgress(inst, Math.min(1, elapsed / UPLOAD_WINDOW_MS));

      if (elapsed >= UPLOAD_WINDOW_MS) break;
    }

    const totalMs = performance.now() - startedAt;
    const avg = this.rateMbps(chunks * payloadSize, totalMs);
    const max = samples.length > 0 ? Math.max(...samples) : avg;
    onProgress(avg, 1);
    return { avg, max, samples };
  }

  private createUploadPayload(): BodyInit {
    const payload = new Uint8Array(UPLOAD_CHUNK_BYTES);
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      for (let offset = 0; offset < payload.byteLength; offset += 65536) {
        const block = new Uint8Array(
          payload.buffer,
          offset,
          Math.min(65536, payload.byteLength - offset),
        );
        crypto.getRandomValues(block);
      }
      return payload as BodyInit;
    }
    for (let index = 0; index < payload.byteLength; index += 1) {
      payload[index] = (index * 31 + 7) & 0xff;
    }
    return payload as BodyInit;
  }
}
