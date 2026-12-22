<?php
$solutionsData = ryc_data('solutions');
$plans = ryc_data('plans');
$solutions = [];
foreach ($solutionsData as $solution) {
    $external = (($solution['external'] ?? false) === true) || (($solution['action'] ?? null) === 'whatsapp');
    $solutions[] = [
        'badge' => $solution['badge'],
        'title' => $solution['title'],
        'description' => $solution['description'],
        'image' => $solution['image'],
        'imageAlt' => $solution['imageAlt'],
        'actionLabel' => $solution['actionLabel'],
        'fragment' => $solution['fragment'] ?? null,
        'external' => $external,
        'href' => (($solution['action'] ?? null) === 'whatsapp')
            ? wa_link('Hola, quiero cotizar conectividad empresarial con R&C.')
            : ($solution['link'] ?? ''),
        'internalLink' => $external ? null : ($solution['link'] ?? '/'),
    ];
}
$empresaUrl = wa_link('Hola, quiero asesoría para un plan de conectividad dedicado para mi empresa.');
?>
<app-soluciones data-comp="soluciones">
<section id="soluciones" class="section section--offwhite soluciones">
  <div class="container">
    <?php section_heading('Servicios y soluciones', 'Todo lo que tu hogar o empresa necesita para estar conectado.', 'Internet por fibra óptica, infraestructura de red, software a la medida y servicios profesionales de tecnología en un solo lugar.', 'center'); ?>

    <ul class="soluciones__grid">
      <?php foreach ($solutions as $solution): ?>
      <li>
        <article class="solution">
          <figure class="solution__media">
            <img src="<?= e(asset($solution['image'])) ?>" alt="<?= e($solution['imageAlt']) ?>" width="800" height="500" loading="lazy" decoding="async" />
          </figure>
          <div class="solution__body">
            <span class="badge solution__badge"><?= e($solution['badge']) ?></span>
            <h3><?= e($solution['title']) ?></h3>
            <p><?= e($solution['description']) ?></p>

            <?php if ($solution['external']): ?>
            <a class="solution__link" href="<?= e($solution['href']) ?>" target="_blank" rel="noopener noreferrer">
              <?= e($solution['actionLabel']) ?>
              <?= icon('external', 15) ?>
            </a>
            <?php else: ?>
            <a class="solution__link" href="<?= e(url($solution['internalLink']) . ($solution['fragment'] ? '#' . $solution['fragment'] : '')) ?>">
              <?= e($solution['actionLabel']) ?>
              <?= icon('arrow-right', 15) ?>
            </a>
            <?php endif; ?>
          </div>
        </article>
      </li>
      <?php endforeach; ?>
    </ul>

    <div id="planes" class="planes">
      <div class="planes__head">
        <span class="badge badge--glass">Planes de internet</span>
        <h3>Planes simétricos de 200, 500 y 1000 Mbps</h3>
        <p>
          Navegación ilimitada, sin límite de descargas ni consumo. Instalación profesional y
          soporte técnico local. Precios y disponibilidad según cobertura: cotiza por WhatsApp.
        </p>
      </div>

      <ul class="planes__grid">
        <?php foreach ($plans as $plan):
            $planWhatsapp = wa_link('Hola, quiero información del plan ' . $plan['name'] . ' de ' . $plan['speedMbps'] . ' Mbps de R&C.');
            ?>
        <li class="plan">
          <h4 class="plan__name"><?= e($plan['name']) ?></h4>
          <p class="plan__speed">
            <span class="plan__speed-num"><?= e((string) $plan['speedMbps']) ?></span>
            <span class="plan__speed-unit">Mbps</span>
          </p>
          <p class="plan__tag">Fibra óptica simétrica</p>
          <ul class="plan__features">
            <?php foreach ($plan['features'] as $feature): ?>
            <li>
              <?= icon('check', 16) ?>
              <span><?= e($feature) ?></span>
            </li>
            <?php endforeach; ?>
          </ul>
          <a class="btn btn--secondary btn--sm plan__cta" href="<?= e($planWhatsapp) ?>" target="_blank" rel="noopener noreferrer">
            <?= icon('whatsapp', 16) ?>
            Cotizar <?= e($plan['name']) ?>
          </a>
        </li>
        <?php endforeach; ?>
      </ul>

      <p class="planes__note">
        ¿Necesitas un enlace dedicado para tu empresa?
        <a href="<?= e($empresaUrl) ?>" target="_blank" rel="noopener noreferrer">Habla con un asesor</a>.
      </p>
    </div>
  </div>
</section>
</app-soluciones>
