<?php
/** Pantalla de carga inicial: fondo blanco, logo transparente y red de nodos con señal. */
?>
<app-loading-screen data-comp="loading-screen">
  <div class="ryc-loader" role="status" aria-live="polite">
    <div class="ryc-loader__stage">
      <svg class="ryc-loader__network" viewBox="0 0 560 380" fill="none" aria-hidden="true" focusable="false">
        <g class="ryc-loader__links">
          <path class="ryc-loader__link" d="M58 82 Q112 54 180 46" />
          <path class="ryc-loader__link" d="M180 46 Q272 28 365 42" />
          <path class="ryc-loader__link" d="M365 42 Q434 58 486 92" />
          <path class="ryc-loader__link" d="M486 92 Q522 172 506 262" />
          <path class="ryc-loader__link" d="M506 262 Q464 318 398 336" />
          <path class="ryc-loader__link" d="M398 336 Q306 356 216 340" />
          <path class="ryc-loader__link" d="M216 340 Q132 322 64 274" />
          <path class="ryc-loader__link" d="M64 274 Q36 178 58 82" />
        </g>

        <g class="ryc-loader__chords">
          <path class="ryc-loader__link ryc-loader__link--soft" d="M64 274 Q18 150 180 46" />
          <path class="ryc-loader__link ryc-loader__link--soft" d="M365 42 Q528 174 398 336" />
          <path class="ryc-loader__link ryc-loader__link--soft" d="M180 46 Q320 4 486 92" />
          <path class="ryc-loader__link ryc-loader__link--soft" d="M398 336 Q220 392 64 274" />
        </g>

        <g class="ryc-loader__signals">
          <path class="ryc-loader__signal" pathLength="100" d="M58 82 Q112 54 180 46" style="--signal-delay: 0s" />
          <path class="ryc-loader__signal" pathLength="100" d="M180 46 Q272 28 365 42" style="--signal-delay: 0.18s" />
          <path class="ryc-loader__signal" pathLength="100" d="M365 42 Q434 58 486 92" style="--signal-delay: 0.36s" />
          <path class="ryc-loader__signal" pathLength="100" d="M486 92 Q522 172 506 262" style="--signal-delay: 0.54s" />
          <path class="ryc-loader__signal" pathLength="100" d="M506 262 Q464 318 398 336" style="--signal-delay: 0.72s" />
          <path class="ryc-loader__signal" pathLength="100" d="M398 336 Q306 356 216 340" style="--signal-delay: 0.9s" />
          <path class="ryc-loader__signal" pathLength="100" d="M216 340 Q132 322 64 274" style="--signal-delay: 1.08s" />
          <path class="ryc-loader__signal" pathLength="100" d="M64 274 Q36 178 58 82" style="--signal-delay: 1.26s" />
        </g>

        <g class="ryc-loader__alternates">
          <path class="ryc-loader__signal ryc-loader__signal--soft" pathLength="100" d="M64 274 Q18 150 180 46" style="--signal-delay: 0.95s" />
          <path class="ryc-loader__signal ryc-loader__signal--soft" pathLength="100" d="M365 42 Q528 174 398 336" style="--signal-delay: 1.35s" />
          <path class="ryc-loader__signal ryc-loader__signal--soft" pathLength="100" d="M180 46 Q320 4 486 92" style="--signal-delay: 0.25s" />
          <path class="ryc-loader__signal ryc-loader__signal--soft" pathLength="100" d="M398 336 Q220 392 64 274" style="--signal-delay: 1.15s" />
        </g>

        <g class="ryc-loader__nodes">
          <g class="ryc-loader__node" transform="translate(58 82)" style="--node-delay: 1.66s">
            <circle class="ryc-loader__node-ring" r="7.5" />
            <circle class="ryc-loader__node-core" r="3.2" />
          </g>
          <g class="ryc-loader__node" transform="translate(180 46)" style="--node-delay: 0.4s">
            <circle class="ryc-loader__node-ring" r="7.5" />
            <circle class="ryc-loader__node-core" r="3.2" />
          </g>
          <g class="ryc-loader__node" transform="translate(365 42)" style="--node-delay: 0.58s">
            <circle class="ryc-loader__node-ring" r="7.5" />
            <circle class="ryc-loader__node-core" r="3.2" />
          </g>
          <g class="ryc-loader__node" transform="translate(486 92)" style="--node-delay: 0.76s">
            <circle class="ryc-loader__node-ring" r="7.5" />
            <circle class="ryc-loader__node-core" r="3.2" />
          </g>
          <g class="ryc-loader__node" transform="translate(506 262)" style="--node-delay: 0.94s">
            <circle class="ryc-loader__node-ring" r="7.5" />
            <circle class="ryc-loader__node-core" r="3.2" />
          </g>
          <g class="ryc-loader__node" transform="translate(398 336)" style="--node-delay: 1.12s">
            <circle class="ryc-loader__node-ring" r="7.5" />
            <circle class="ryc-loader__node-core" r="3.2" />
          </g>
          <g class="ryc-loader__node" transform="translate(216 340)" style="--node-delay: 1.3s">
            <circle class="ryc-loader__node-ring" r="7.5" />
            <circle class="ryc-loader__node-core" r="3.2" />
          </g>
          <g class="ryc-loader__node" transform="translate(64 274)" style="--node-delay: 1.48s">
            <circle class="ryc-loader__node-ring" r="7.5" />
            <circle class="ryc-loader__node-core" r="3.2" />
          </g>
        </g>
      </svg>

      <img class="ryc-loader__logo" src="<?= e(asset('/assets/img/logo-ryc.png')) ?>" width="348" height="166" alt="" fetchpriority="high" />
    </div>

    <p class="ryc-loader__caption" aria-hidden="true">Conectando tu mundo</p>
    <span class="sr-only">Cargando R&amp;C Redes y Comunicaciones…</span>
  </div>
</app-loading-screen>
