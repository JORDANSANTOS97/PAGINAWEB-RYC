<?php
$reportUrl = wa_link('Hola, hice el test de velocidad y no coincide con la velocidad de mi plan contratado. Quiero reportar una falla:');
$readings = [
    [
        'name' => 'Descarga',
        'unit' => 'Mbps',
        'text' => 'Velocidad con la que recibes contenido: páginas web, video, descargas y actualizaciones.',
    ],
    [
        'name' => 'Carga',
        'unit' => 'Mbps',
        'text' => 'Velocidad con la que envías datos: videollamadas, archivos, copias de respaldo y juegos en línea.',
    ],
    [
        'name' => 'Latencia',
        'unit' => 'ms',
        'text' => 'Tiempo que tarda la conexión en responder. Menos milisegundos significan una experiencia más ágil.',
    ],
    [
        'name' => 'Jitter',
        'unit' => 'ms',
        'text' => 'Variación de la latencia. Valores altos afectan streaming y videollamadas.',
    ],
    [
        'name' => 'Estabilidad',
        'unit' => '%',
        'text' => 'Consistencia de la conexión medida por variación, jitter y pérdida de paquetes.',
    ],
];
?>
<app-velocidad data-comp="velocidad">
<?php page_hero(
    'Diagnóstico de red',
    'Test de Velocidad',
    'Mide la velocidad real de tu conexión: descarga, carga, latencia, jitter y estabilidad. Un diagnóstico completo, directo desde tu navegador, para saber si tu servicio rinde como debería.'
); ?>

<section class="section velocidad">
  <div class="container">
    <div class="velocidad__panel">
      <div class="velocidad__top">
        <p class="velocidad__clock" aria-live="polite">
          <?= icon('clock', 16) ?>
          <span>Fecha y hora:</span>
          <time data-vel-now>—</time>
        </p>
        <p class="velocidad__engine" data-vel-engine>
          <?= signal_bars('checking') ?>
          <span>nPerf mide con precisión velocidad de descarga, carga y latencia</span>
        </p>
      </div>

      <p class="velocidad__offline" role="alert" data-vel-offline hidden>
        <?= icon('wifi', 16) ?>
        <span>
          Sin conexión a internet. Cuando vuelvas a estar en línea podrás iniciar el test.
        </span>
      </p>

      <aside class="velocidad__onboarding" aria-label="Consejo para una medición fiable" data-vel-onboarding>
        <span class="velocidad__onboarding-icon" aria-hidden="true">
          <?= icon('router', 18) ?>
        </span>
        <div>
          <strong>Antes de medir</strong>
          <p>Pausa las descargas, actualizaciones y cualquier otro uso intensivo de internet en tu dispositivo y en el resto de dispositivos conectados a tu red. Haz varias pruebas a distintas horas del día para obtener una idea más concreta de cómo funciona realmente tu conexión.</p>
        </div>
        <button
          type="button"
          class="velocidad__onboarding-dismiss"
          data-vel-dismiss-onboarding
        >
          Entendido
        </button>
      </aside>

      <ol class="speed-steps" aria-label="Fases del test de velocidad">
        <li class="speed-step" data-vel-step>
          <span class="speed-step__dot" data-vel-step-dot><?= icon('clock', 14) ?></span>
          <span class="speed-step__label">Latencia</span>
        </li>
        <li class="speed-step" data-vel-step>
          <span class="speed-step__dot" data-vel-step-dot><?= icon('download', 14) ?></span>
          <span class="speed-step__label">Descarga</span>
        </li>
        <li class="speed-step" data-vel-step>
          <span class="speed-step__dot" data-vel-step-dot><?= icon('upload', 14) ?></span>
          <span class="speed-step__label">Carga</span>
        </li>
      </ol>

      <div class="speed-gauge" data-vel-gauge>
        <svg
          class="speed-gauge__svg"
          viewBox="0 0 240 200"
          role="img"
          aria-label="Medición actual: — Mbps"
          data-vel-gauge-svg
        >
          <defs>
            <linearGradient id="gauge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#7096d1" />
              <stop offset="55%" stop-color="#334eac" />
              <stop offset="100%" stop-color="#081f5c" />
            </linearGradient>
          </defs>
          <path
            class="speed-gauge__track"
            d="M 54.95 185.05 A 92 92 0 1 1 185.05 185.05"
          />
          <path
            class="speed-gauge__arc"
            d="M 54.95 185.05 A 92 92 0 1 1 185.05 185.05"
            pathLength="100"
            style="stroke-dasharray: 0.00 100"
            data-vel-gauge-arc
          />
        </svg>
        <div class="speed-gauge__readout">
          <span class="speed-gauge__label" data-vel-gauge-label>Listo</span>
          <span class="speed-gauge__value" data-vel-gauge-value>—</span>
          <span class="speed-gauge__unit" data-vel-gauge-unit>Mbps</span>
        </div>
      </div>

      <div class="live-chart" data-vel-chart>
        <div class="live-chart__head">
          <span class="live-chart__title">Actividad en tiempo real</span>
          <span class="live-chart__scale" data-vel-chart-scale>Escala · 10 Mbps</span>
        </div>
        <div class="live-chart__plot" data-vel-chart-plot>
          <div class="live-chart__placeholder" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
          <span class="live-chart__scan" aria-hidden="true" data-vel-scan hidden></span>
        </div>
        <div class="live-chart__legend">
          <span class="live-chart__legend-item">
            <span class="live-chart__color live-chart__color--download"></span>
            Descarga
          </span>
          <span class="live-chart__legend-item">
            <span class="live-chart__color live-chart__color--upload"></span>
            Carga
          </span>
        </div>
      </div>

      <div class="velocidad__progress" data-vel-progress hidden>
        <div
          class="velocidad__track"
          role="progressbar"
          aria-label="Progreso del test de velocidad"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
          data-vel-track
        >
          <span class="velocidad__bar" style="width: 0%" data-vel-bar></span>
        </div>
        <p
          class="velocidad__status"
          role="status"
          aria-live="polite"
          data-vel-status
        ></p>
      </div>

      <div class="velocidad__actions">
        <button type="button" class="btn btn--outline" data-vel-cancel hidden>Cancelar test</button>
        <button type="button" class="btn btn--primary" data-vel-start>
          <?= icon('gauge', 18) ?>
          <span data-vel-start-label>Iniciar test</span>
        </button>
      </div>

      <p class="velocidad__hint">
        nPerf mide con precisión los indicadores clave de tu conexión: velocidad de descarga,
        velocidad de carga y latencia. Antes de empezar, pausa las descargas, actualizaciones
        y cualquier otro uso intensivo de internet en tu dispositivo y en el resto de
        dispositivos conectados a tu red. Haz varias pruebas a distintas horas del día
        para obtener una idea más concreta de cómo funciona realmente tu conexión.
      </p>

      <div class="velocidad__nperf-section">
        <h3 class="velocidad__nperf-title">¿Por qué confiar en nPerf?</h3>
        <p class="velocidad__nperf-text">
          nPerf es el estándar de la industria para pruebas de velocidad de internet.
          Nuestra medición complementa los resultados de nPerf con diagnósticos
          profundos de estabilidad, jitter y pérdida de paquetes.
        </p>
        <div class="velocidad__nperf-features">
          <div class="nperf-feature">
            <?= icon('shield', 16) ?>
            <p><strong>Medición precisa:</strong> Velocidad de descarga, carga y latencia</p>
          </div>
          <div class="nperf-feature">
            <?= icon('layers', 16) ?>
            <p><strong>Diagnóstico profundo:</strong> Identifica problemas específicos</p>
          </div>
          <div class="nperf-feature">
            <?= icon('gauge', 16) ?>
            <p><strong>Resultados confiables:</strong> Sin valores inventados</p>
          </div>
        </div>
      </div>
    </div>

    <section class="speed-results" aria-labelledby="resultados-title" data-vel-results hidden>
      <div class="speed-results__head">
        <div class="speed-results__heading">
          <span class="badge">Resultados</span>
          <h2 id="resultados-title">Tu conexión, medida</h2>
        </div>
        <button
          type="button"
          class="btn btn--outline btn--sm speed-results__copy"
          data-vel-copy
        >
          <span data-vel-copy-icon aria-hidden="true" style="display: contents"><?= icon('copy', 16) ?></span>
          <span aria-live="polite" data-vel-copy-label>Copiar resultados</span>
        </button>
      </div>

      <div class="results__grid">
        <div class="result-item">
          <span class="result-item__label">Máximo Descarga</span>
          <p class="result-item__value" data-vel-result="max-download">— Mbps</p>
        </div>
        <div class="result-item">
          <span class="result-item__label">Promedio Descarga</span>
          <p class="result-item__value" data-vel-result="avg-download">— Mbps</p>
        </div>
        <div class="result-item">
          <span class="result-item__label">Máximo Carga</span>
          <p class="result-item__value" data-vel-result="max-upload">— Mbps</p>
        </div>
        <div class="result-item">
          <span class="result-item__label">Promedio Carga</span>
          <p class="result-item__value" data-vel-result="avg-upload">— Mbps</p>
        </div>
        <div class="result-item">
          <span class="result-item__label">Latencia</span>
          <p class="result-item__value" data-vel-result="latency">— ms</p>
        </div>
        <div class="result-item">
          <span class="result-item__label">Jitter</span>
          <p class="result-item__value" data-vel-result="jitter">— ms</p>
        </div>
        <div class="result-item">
          <span class="result-item__label">Pérdida de paquetes</span>
          <p class="result-item__value" data-vel-result="packet-loss">—%</p>
        </div>
        <div class="result-item">
          <span class="result-item__label">Latencia bajo carga</span>
          <p class="result-item__value" data-vel-result="load-latency">— ms</p>
        </div>
      </div>

      <div class="stability-indicator" role="status" aria-label="Indicador de estabilidad">
        <span class="stability-label">Estabilidad</span>
        <span class="stability-value" data-vel-stability-value>— · 0%</span>
        <div class="stability-bar">
          <div class="stability-bar__fill" style="width: 0%" data-vel-stability-fill></div>
        </div>
      </div>

      <div class="network-diagnostic" data-vel-issues-wrap hidden>
        <h3>Hallazgos en tu conexión</h3>
        <div class="issues-list" data-vel-issues></div>
      </div>
    </section>

    <div class="velocidad__grid">
      <section class="info-card" aria-labelledby="lectura-title">
        <h2 id="lectura-title">Cómo leer tu resultado</h2>
        <dl class="readings">
          <?php foreach ($readings as $reading): ?>
          <div class="reading">
            <dt>
              <?= e($reading['name']) ?>
              <span class="reading__unit"><?= e($reading['unit']) ?></span>
            </dt>
            <dd><?= e($reading['text']) ?></dd>
          </div>
          <?php endforeach; ?>
        </dl>
      </section>

      <section class="info-card" aria-labelledby="diagnosis-title">
        <h2 id="diagnosis-title">Diagnóstico de red</h2>
        <ul class="diagnosis-list">
          <li>
            <strong>Posibles dificultades con archivos adjuntos grandes:</strong>
            <span data-diag="large-files">
              La mayoría de redes puede tardar o fallar al descargar archivos grandes si la
              velocidad es baja o la latencia alta.
            </span>
          </li>
          <li>
            <strong>Navegación aceptable con ralentizaciones:</strong>
            <span data-diag="navigation">
              Puede haber demoras en cargar páginas o retrasos en interacciones.
            </span>
          </li>
          <li>
            <strong>Streaming de música posible con interrupciones:</strong>
            <span data-diag="music">
              Calidad variable, pueden ocurrir interrupciones o buffering.
            </span>
          </li>
          <li>
            <strong>Vídeos entrecortados o calidad muy baja:</strong>
            <span data-diag="video">
              La resolución automática puede ser reducida y el video puede mostrar cuadros rotos.
            </span>
          </li>
          <li>
            <strong>Interrupciones frecuentes de audio/vídeo:</strong>
            <span data-diag="interruptions">
              Problemas de sincronización y paquetes perdidos afectan la calidad.
            </span>
          </li>
          <li>
            <strong>Transferencias muy lentas o fallos frecuentes:</strong>
            <span data-diag="uploads">
              Subidas de archivos grandes pueden fallar o tardar mucho tiempo.
            </span>
          </li>
          <li>
            <strong>Latencia significativa:</strong>
            <span data-diag="latency">
              Respuestas lentas en aplicaciones, juegos en línea degradados.
            </span>
          </li>
          <li>
            <strong>Experiencia de juego degradada:</strong>
            <span data-diag="gaming">
              Latencia y varianza afectan el rendimiento en juegos en línea.
            </span>
          </li>
        </ul>
      </section>
    </div>

    <div class="velocidad__cta" data-vel-cta hidden>
      <div>
        <h2>¿Los resultados no coinciden con tu plan?</h2>
        <p>
          Si tu velocidad está muy por debajo de lo contratado, repórtalo: revisamos tu conexión
          y te acompañamos en la solución.
        </p>
      </div>
      <div class="velocidad__cta-actions">
        <a
          class="btn btn--primary"
          href="<?= e($reportUrl) ?>"
          target="_blank"
          rel="noopener noreferrer"
        >
          <?= icon('whatsapp', 18) ?>
          Reportar una falla
        </a>
        <a class="btn btn--secondary" href="<?= e(url('/pqrs')) ?>">
          Radicar PQRSF
          <?= icon('arrow-right', 18) ?>
        </a>
      </div>
    </div>

    <p class="velocidad__disclaimer">
      Los resultados son orientativos y pueden variar según el dispositivo, la red Wi-Fi, el
      navegador y la congestión del momento. Esta medición no reemplaza el trámite oficial de una
      PQRSF ante <strong>R&amp;C</strong>.
    </p>
  </div>
</section>
</app-velocidad>
