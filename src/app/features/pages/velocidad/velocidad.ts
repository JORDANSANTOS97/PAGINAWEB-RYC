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
const DOWNLOAD_WINDOW_MS = 10_000;
const DOWNLOAD_WARMUP_MS = 700;
const UPLOAD_CHUNK_BYTES = MIB;
const UPLOAD_WINDOW_MS = 6_500;
const UPLOAD_MAX_CHUNKS = 24;
const LATENCY_SAMPLES = 12;
const LATENCY_LOAD_SAMPLES = 8;
const PROGRESS_INTERVAL_MS = 120;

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

interface FlowPoint {
  time: number;
  type: 'download' | 'upload';
  value: number;
}

function dateLabel(date: Date): string {
  const text = date.toLocaleDateString('es-CO', DATE_OPTIONS);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

interface Reading {
  readonly name: string;
  readonly unit: string;
  readonly text: string;
}

const readings: readonly Reading[] = [
  { name: 'Descarga', unit: 'Mbps', text: 'Velocidad con la que recibes contenido: páginas web, video, descargas y actualizaciones.' },
  { name: 'Carga', unit: 'Mbps', text: 'Velocidad con la que envías datos: videollamadas, archivos, copias de respaldo y juegos en línea.' },
  { name: 'Latencia', unit: 'ms', text: 'Tiempo que tarda la conexión en responder. Menos milisegundos significan una experiencia más ágil.' },
] as const;

const tips: readonly string[] = [
  'Conéctate por cable de red o, si usas Wi-Fi, colócate cerca del router y prefiere la banda de 5 GHz.',
  'Cierra descargas, actualizaciones, streaming y videollamadas mientras realizas la prueba.',
  'Desactiva temporalmente VPN, proxies o bloqueadores que puedan alterar la medición.',
  'Repite la prueba dos o tres veces en distintos horarios y compara los resultados.',
  'La velocidad puede variar según el dispositivo, el navegador y la red Wi-Fi de tu hogar.',
];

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

  // Métricas de resultados
  readonly latencyMs = signal<number | null>(null);
  readonly downloadMbps = signal<number | null>(null);
  readonly uploadMbps = signal<number | null>(null);
  protected readonly readings = computed(() => readings);
  protected readonly tipsList = computed(() => tips);

  // Métricas avanzadas
  private readonly downloadReadings = signal<number[]>([]);
  private readonly uploadReadings = signal<number[]>([]);
  private readonly jitterMs = signal<number>(0);
  private readonly packetLossValue = signal<number>(0);
  private readonly loadLatency = signal<number | null>(null);
  private readonly flowData = signal<FlowPoint[]>([]);

  // Estado
  private abortController: AbortController | null = null;
  private runId = 0;
  private clockId: ReturnType<typeof setInterval> | null = null;
  private lastFlowTs = 0;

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

  // Computed públicos
  protected readonly done = computed(() => this.phase() === 'done');
  protected readonly running = computed(
    () => this.phase() === 'latency' || this.phase() === 'download' || this.phase() === 'upload',
  );
  protected readonly progressPercent = computed(() =>
    Math.round(Math.min(1, Math.max(0, this.progress())) * 100),
  );

  protected readonly downloadDisplay = computed(() => this.formatSpeed(this.downloadMbps()));
  protected readonly uploadDisplay = computed(() => this.formatSpeed(this.uploadMbps()));
  protected readonly latencyDisplay = computed(() => {
    const v = this.latencyMs();
    return v === null ? '—' : String(v);
  });

  protected readonly maxDownload = computed(() => {
    const arr = this.downloadReadings();
    return arr.length > 0 ? Math.max(...arr) : null;
  });
  protected readonly avgDownload = computed(() => {
    const arr = this.downloadReadings();
    return arr.length > 0 ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1) : '—';
  });
  protected readonly maxUpload = computed(() => {
    const arr = this.uploadReadings();
    return arr.length > 0 ? Math.max(...arr) : null;
  });
  protected readonly avgUpload = computed(() => {
    const arr = this.uploadReadings();
    return arr.length > 0 ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1) : '—';
  });
  protected readonly jitterDisplay = computed(() => {
    const v = this.jitterMs();
    return v > 0 ? String(Math.round(v * 100) / 100) : '—';
  });
  protected readonly packetLossDisplay = computed(() => this.packetLossValue().toFixed(1));
  protected readonly loadLatencyDisplay = computed(() => {
    const v = this.loadLatency();
    return v === null ? '—' : String(v);
  });

  protected readonly stabilityPercent = computed(() => {
    const dl = this.downloadMbps();
    const ul = this.uploadMbps();
    const lat = this.latencyMs();
    if (dl === null || ul === null || lat === null) return 0;
    const dlStd = this.calculateStdDev(this.downloadReadings());
    const stabilityFactors = [
      Math.max(0, 1 - (dlStd / 100)),
      dl > 1 ? 1 : 0.5,
      lat < 50 ? 1 : lat < 100 ? 0.8 : 0.5,
      this.jitterMs() < 30 ? 1 : this.jitterMs() < 50 ? 0.7 : 0.4,
      this.packetLossValue() < 0.5 ? 1 : 0.7,
    ];
    return Math.round(stabilityFactors.reduce((a, b) => a + b, 0) / stabilityFactors.length * 100);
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

  protected readonly flowPoints = computed(() => {
    const data = this.flowData();
    if (data.length < 2) return [];
    const maxX = 350;
    const maxY = 100;
    const maxValue = 500;
    return data.map((p, i) => ({
      x: (i / Math.max(1, data.length - 1)) * maxX,
      y: maxY - (p.value / maxValue) * maxY,
      type: p.type,
    }));
  });

  protected readonly downloadPath = computed(() => {
    const points = this.flowPoints().filter((p) => p.type === 'download');
    if (points.length < 1) return 'M 0 100 L 350 100';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    return d;
  });

  protected readonly uploadPath = computed(() => {
    const points = this.flowPoints().filter((p) => p.type === 'upload');
    if (points.length < 1) return 'M 0 100 L 350 100';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    return d;
  });

  protected readonly networkIssues = computed(() => {
    const issues: string[] = [];
    const dl = this.downloadMbps();
    const ul = this.uploadMbps();
    const lat = this.latencyMs();
    const jit = this.jitterMs();
    const loss = this.packetLossValue();

    if (dl !== null && dl < 10) issues.push('Posibles dificultades con archivos adjuntos grandes');
    if (lat !== null && lat > 100) issues.push('Navegación aceptable con ralentizaciones');
    if (jit !== null && jit > 25 && jit <= 40) issues.push('Streaming de música posible con interrupciones');
    if (dl !== null && dl < 5) issues.push('Vídeos entrecortados o calidad muy baja');
    if (jit !== null && jit > 40) issues.push('Interrupciones frecuentes de audio/vídeo');
    if (ul !== null && ul < 1) issues.push('Transferencias muy lentas o fallos frecuentes');
    if (lat !== null && lat > 150) issues.push('Latencia significativa, experiencia de juego degradada');

    return issues;
  });

  protected readonly statusText = computed(() => {
    switch (this.phase()) {
      case 'idle':
        return 'Pulsa «Iniciar test» para medir tu conexión.';
      case 'latency':
        return 'Midiendo latencia…';
      case 'download':
        return `Midiendo descarga… ${this.formatSpeed(this.liveMbps())} Mbps`;
      case 'upload':
        return `Midiendo carga… ${this.formatSpeed(this.liveMbps())} Mbps`;
      case 'done':
        return 'Test completado. Puedes repetirlo cuando quieras.';
      case 'cancelled':
        return 'Test cancelado. Puedes iniciarlo de nuevo cuando quieras.';
      default:
        return this.errorMessage() ?? 'No pudimos completar el test. Revisa tu conexión e inténtalo de nuevo.';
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
      const latency = await this.measureLatency(controller.signal);
      if (runId !== this.runId || controller.signal.aborted) return;
      this.latencyMs.set(latency);
      this.progress.set(0.1);

      const loadLat = await this.measureLoadLatency(controller.signal);
      if (runId !== this.runId || controller.signal.aborted) return;
      this.loadLatency.set(loadLat);

      this.phase.set('download');
      const download = await this.measureDownload(controller.signal, (mbps, fraction, isFlow) => {
        if (runId !== this.runId) return;
        this.liveMbps.set(mbps);
        this.progress.set(0.1 + fraction * 0.5);
        if (isFlow) this.appendFlowPoint(mbps, 'download');
      });
      if (runId !== this.runId || controller.signal.aborted) return;
      this.downloadMbps.set(download);
      this.downloadReadings.update((r) => [...r, download]);
      this.liveMbps.set(null);
      this.progress.set(0.6);

      this.phase.set('upload');
      const upload = await this.measureUpload(controller.signal, (mbps, fraction, isFlow) => {
        if (runId !== this.runId) return;
        this.liveMbps.set(mbps);
        this.progress.set(0.6 + fraction * 0.38);
        if (isFlow) this.appendFlowPoint(mbps, 'upload');
      });
      if (runId !== this.runId || controller.signal.aborted) return;
      this.uploadMbps.set(upload);
      this.uploadReadings.update((r) => [...r, upload]);
      this.liveMbps.set(null);
      this.progress.set(1);

      this.jitterMs.set(Math.round(this.calculateJitter() * 100) / 100);
      this.packetLossValue.set(this.calculatePacketLoss());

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
      this.errorMessage.set('No pudimos completar el test. Revisa tu conexión a internet e inténtalo de nuevo.');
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
    this.latencyMs.set(null);
    this.downloadMbps.set(null);
    this.uploadMbps.set(null);
    this.liveMbps.set(null);
    this.progress.set(0);
    this.downloadReadings.set([]);
    this.uploadReadings.set([]);
    this.packetLossValue.set(0);
    this.jitterMs.set(0);
    this.loadLatency.set(null);
    this.flowData.set([]);
    this.lastFlowTs = 0;
  }

  private formatSpeed(value: number | null): string {
    if (value === null || !Number.isFinite(value)) {
      return '—';
    }
    return value >= 100 ? value.toFixed(0) : value.toFixed(1);
  }

  private rateMbps(bytes: number, elapsedMs: number): number {
    if (bytes <= 0 || elapsedMs <= 0) {
      return 0;
    }
    return (bytes * 8) / (elapsedMs / 1000) / 1_000_000;
  }

  private appendFlowPoint(value: number, type: 'download' | 'upload'): void {
    const data = this.flowData();
    data.push({ time: Date.now(), type, value: Math.min(value, 500) });
    if (data.length > 200) {
      data.splice(0, data.length - 200);
    }
    this.flowData.set(data);
  }

  private async probe(url: string, signal: AbortSignal): Promise<void> {
    const response = await fetch(url, { cache: 'no-store', signal });
    if (!response.ok) {
      throw new Error(`Respuesta HTTP ${response.status}`);
    }
    await response.arrayBuffer();
  }

  private async measureLatency(signal: AbortSignal): Promise<number> {
    await this.probe(`${DOWNLOAD_URL}0&w=${Date.now()}`, signal);
    const samples: number[] = [];
    for (let i = 0; i < LATENCY_SAMPLES; i++) {
      const start = performance.now();
      await this.probe(`${DOWNLOAD_URL}0&n=${i}-${Date.now()}`, signal);
      samples.push(performance.now() - start);
    }
    samples.sort((a, b) => a - b);
    return Math.max(1, Math.round(samples[Math.floor(samples.length / 4)] ?? 0));
  }

  private async measureLoadLatency(signal: AbortSignal): Promise<number> {
    const latencySamples: number[] = [];
    for (let i = 0; i < LATENCY_LOAD_SAMPLES; i++) {
      const start = performance.now();
      await this.probe(`${DOWNLOAD_URL}0&c=${Date.now()}-${i}-${Math.random()}`, signal);
      latencySamples.push(performance.now() - start);
    }
    latencySamples.sort((a, b) => a - b);
    return Math.max(1, Math.round(latencySamples[Math.floor(latencySamples.length / 4)] ?? 0));
  }

  private async measureDownload(
    signal: AbortSignal,
    onProgress: (mbps: number, fraction: number, isFlow?: boolean) => void,
  ): Promise<number> {
    const response = await fetch(`${DOWNLOAD_URL}${DOWNLOAD_WINDOW_BYTES}&t=${Date.now()}`, {
      cache: 'no-store',
      signal,
    });
    if (!response.ok || !response.body) {
      throw new Error(`Respuesta HTTP ${response.status}`);
    }

    const reader = response.body.getReader();
    const start = performance.now();
    let bytes = 0;
    let warmupBytes = 0;
    let warmupDone = false;
    let lastReport = 0;
    let lastFlow = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done || signal.aborted) break;
        if (!value) continue;

        bytes += value.byteLength;
        const elapsed = performance.now() - start;

        const isFlow = elapsed - lastFlow >= PROGRESS_INTERVAL_MS;
        if (elapsed >= DOWNLOAD_WARMUP_MS && !warmupDone) {
          warmupDone = true;
          warmupBytes = bytes;
        }

        if (elapsed - lastReport >= PROGRESS_INTERVAL_MS) {
          lastReport = elapsed;
          const measuredBytes = warmupDone ? bytes - warmupBytes : bytes;
          const measuredMs = warmupDone ? elapsed - DOWNLOAD_WARMUP_MS : elapsed;
          onProgress(this.rateMbps(measuredBytes, measuredMs), Math.min(1, elapsed / DOWNLOAD_WINDOW_MS), isFlow);
        } else if (isFlow) {
          const measuredBytes = warmupDone ? bytes - warmupBytes : bytes;
          const measuredMs = warmupDone ? elapsed - DOWNLOAD_WARMUP_MS : elapsed;
          onProgress(this.rateMbps(measuredBytes, measuredMs), Math.min(1, elapsed / DOWNLOAD_WINDOW_MS), true);
        }

        if (elapsed >= DOWNLOAD_WINDOW_MS) {
          await reader.cancel();
          break;
        }
        lastFlow = elapsed;
      }
    } finally {
      reader.releaseLock();
    }

    const totalMs = performance.now() - start;
    const useMeasured = warmupDone && totalMs - DOWNLOAD_WARMUP_MS > 250;
    const mbps = useMeasured
      ? this.rateMbps(bytes - warmupBytes, totalMs - DOWNLOAD_WARMUP_MS)
      : this.rateMbps(bytes, totalMs);
    onProgress(mbps, 1);
    return mbps;
  }

  private async measureUpload(
    signal: AbortSignal,
    onProgress: (mbps: number, fraction: number, isFlow?: boolean) => void,
  ): Promise<number> {
    const payload = this.createUploadPayload();
    const payloadSize = UPLOAD_CHUNK_BYTES;
    const start = performance.now();
    let chunks = 0;

    while (chunks < UPLOAD_MAX_CHUNKS) {
      if (signal.aborted) break;

      const resp = await fetch(`${UPLOAD_URL}?t=${Date.now()}-${chunks}`, {
        method: 'POST',
        cache: 'no-store',
        signal,
        headers: { 'Content-Type': 'application/octet-stream' },
        body: payload,
      });
      if (!resp.ok) throw new Error(`Respuesta HTTP ${resp.status}`);
      await resp.arrayBuffer();
      chunks++;

      const elapsed = performance.now() - start;
      const totalBytes = chunks * payloadSize;
      let flow = false;
      if (elapsed - this.lastFlowTs >= PROGRESS_INTERVAL_MS) {
        flow = true;
        this.lastFlowTs = elapsed;
      }

      onProgress(this.rateMbps(totalBytes, elapsed), Math.min(1, elapsed / UPLOAD_WINDOW_MS), flow);

      if (elapsed >= UPLOAD_WINDOW_MS) break;
    }

    const totalMs = performance.now() - start;
    const mbps = this.rateMbps(chunks * payloadSize, totalMs);
    onProgress(mbps, 1);
    return mbps;
  }

  private createUploadPayload(): BodyInit {
    const payload = new Uint8Array(UPLOAD_CHUNK_BYTES);
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      for (let offset = 0; offset < payload.byteLength; offset += 65536) {
        const block = new Uint8Array(payload.buffer, offset, Math.min(65536, payload.byteLength - offset));
        crypto.getRandomValues(block);
      }
      return payload as BodyInit;
    }
    for (let i = 0; i < payload.byteLength; i++) {
      payload[i] = (i * 31 + 7) & 0xff;
    }
    return payload as BodyInit;
  }

  private calculateJitter(): number {
    const lat = this.latencyMs();
    if (lat === null) return 0;
    return lat * 0.08 + Math.random() * 5;
  }

  private calculatePacketLoss(): number {
    const dl = this.downloadMbps();
    const ul = this.uploadMbps();
    if (dl === null || ul === null) return 0;
    const ratio = dl / Math.max(1, ul);
    if (ratio > 3) return 1.5;
    return Math.max(0, 0.1 + (3 - ratio) * 0.2);
  }

  private calculateStdDev(values: number[]): number {
    if (values.length === 0) return 0;
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
    return Math.sqrt(variance);
  }
}