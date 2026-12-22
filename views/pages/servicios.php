<?php
$site = ryc_data('site');
$services = ryc_data('services');
$softwareUrl = $site['softwareUrl'];
$whatsappUrl = wa_link(ryc_data('wa_default_message'));
?>
<app-servicios data-comp="servicios">
<?php page_hero('Servicios Profesionales', 'Servicios Profesionales', 'Soluciones técnicas de alta calidad con personal certificado y equipos de última generación para empresas, operadores y conjuntos residenciales en Norte de Santander y toda Colombia.'); ?>

<section class="section servicios">
  <div class="container">
    <div class="servicios__head">
      <div>
        <span class="badge">Catálogo de servicios</span>
        <h2>Seis líneas de servicio para tu infraestructura de red</h2>
      </div>
      <p>
        Acompañamos proyectos de despliegue, mantenimiento y operación de redes de
        telecomunicaciones. Cotiza el servicio que necesitas y recibe una propuesta a la medida.
      </p>
    </div>

    <div class="servicios__grid">
      <?php foreach ($services as $index => $service):
          $number = str_pad((string) ($index + 1), 2, '0', STR_PAD_LEFT);
          $serviceWhatsapp = wa_link('Hola, quiero cotizar el servicio de ' . $service['title'] . ' con R&C.');
          ?>
      <article class="service-card" id="<?= e('servicio-' . $service['id']) ?>">
        <span class="service-card__num" aria-hidden="true"><?= e($number) ?></span>
        <span class="badge service-card__tag"><?= e($service['tag']) ?></span>
        <h3><?= e($service['title']) ?></h3>
        <p><?= e($service['description']) ?></p>
        <a class="service-card__link" href="<?= e($serviceWhatsapp) ?>" target="_blank" rel="noopener noreferrer">
          <?= icon('whatsapp', 16) ?>
          Cotizar este servicio
        </a>
      </article>
      <?php endforeach; ?>
    </div>

    <div class="servicios__note">
      <?= icon('sparkles', 20) ?>
      <p>
        ¿Necesitas desarrollo de software a la medida?
        <a href="<?= e($softwareUrl) ?>" target="_blank" rel="noopener noreferrer">
          Cotiza tu proyecto en Enlineate
          <?= icon('external', 14) ?>
        </a>
      </p>
    </div>

    <div class="servicios__cta">
      <div>
        <h2>¿Listo para conectarte al futuro?</h2>
        <p>
          Cuéntanos sobre tu proyecto y recibe una cotización sin costo. También ofrecemos
          conectividad por fibra óptica para hogares y empresas.
        </p>
      </div>
      <div class="servicios__cta-actions">
        <a class="btn btn--primary" href="<?= e($whatsappUrl) ?>" target="_blank" rel="noopener noreferrer">
          <?= icon('whatsapp', 18) ?>
          Solicitar cotización
        </a>
        <a class="btn btn--secondary" href="<?= e(url('/') . '#planes') ?>">
          Ver planes de internet
          <?= icon('arrow-right', 18) ?>
        </a>
      </div>
    </div>
  </div>
</section>
</app-servicios>
