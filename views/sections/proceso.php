<?php $steps = ryc_data('process_steps'); ?>
<app-proceso data-comp="proceso">
<section id="proceso" class="section proceso">
  <div class="container proceso__grid">
    <div class="proceso__content">
      <?php section_heading('Cómo trabajamos', 'De la primera llamada al internet funcionando.', 'Un proceso claro, sin letra menuda y con acompañamiento técnico en cada etapa.'); ?>

      <ol class="steps">
        <?php foreach ($steps as $step): ?>
        <li class="step">
          <span class="step__num" aria-hidden="true"><?= e($step['number']) ?></span>
          <div class="step__body">
            <h3><?= e($step['title']) ?></h3>
            <p><?= e($step['description']) ?></p>
          </div>
        </li>
        <?php endforeach; ?>
      </ol>
    </div>

    <div class="proceso__visual">
      <figure class="proceso__figure">
        <img src="<?= e(asset('/assets/img/proceso-brand.webp')) ?>" alt="Gráfica de marca de R&amp;C Redes y Comunicaciones con una ciudad conectada por fibra óptica" width="1280" height="853" loading="lazy" decoding="async" />
      </figure>
      <div class="proceso__callout">
        <?= icon('headset', 22) ?>
        <div>
          <strong>Soporte técnico 24/7</strong>
          <span>Acompañamiento antes, durante y después de la instalación.</span>
        </div>
      </div>
    </div>
  </div>
</section>
</app-proceso>
