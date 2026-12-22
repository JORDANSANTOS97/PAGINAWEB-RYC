<?php
$site = ryc_data('site');
$whatsappCta = wa_link(ryc_data('wa_default_message'));
$mailUrl = 'mailto:' . $site['email'] . '?subject=' . rawurlencode('Consulta desde la página web de R&C');
$channels = [
    [
        'icon' => 'whatsapp',
        'label' => 'WhatsApp',
        'value' => $site['whatsappDisplay'],
        'href' => $whatsappCta,
        'external' => true,
    ],
    [
        'icon' => 'phone',
        'label' => 'Teléfono',
        'value' => $site['phoneDisplay'],
        'href' => 'tel:' . $site['phoneTel'],
        'external' => false,
    ],
    [
        'icon' => 'mail',
        'label' => 'Correo',
        'value' => $site['email'],
        'href' => $mailUrl,
        'external' => false,
    ],
];
?>
<app-contacto data-comp="contacto">
<section id="contacto" class="contacto">
  <div class="container">
    <div class="contacto__panel">
      <div class="contacto__copy">
        <span class="badge badge--glass">Hablemos</span>
        <h2>¿Listo para conectar tu hogar o empresa?</h2>
        <p>
          Escríbenos por WhatsApp y te confirmamos cobertura en tu zona, te recomendamos el plan
          ideal y te enviamos una cotización sin compromiso.
        </p>

        <ul class="contacto__list">
          <li>
            <?= icon('map-pin', 20) ?>
            <div>
              <strong>Dirección</strong>
              <span><?= e($site['address']['street']) ?>, <?= e($site['address']['city']) ?>, <?= e($site['address']['region']) ?></span>
            </div>
          </li>
          <li>
            <?= icon('headset', 20) ?>
            <div>
              <strong>Soporte técnico</strong>
              <span>Atención 24/7 para clientes con servicio activo.</span>
            </div>
          </li>
        </ul>

        <div class="contacto__actions">
          <a class="btn btn--primary" href="<?= e($whatsappCta) ?>" target="_blank" rel="noopener noreferrer">
            <?= icon('whatsapp', 18) ?>
            Escríbenos por WhatsApp
          </a>
          <a class="btn btn--secondary" href="<?= e(url('/pqrs')) ?>">Radicar PQRSF</a>
        </div>
      </div>

      <div class="contacto__card">
        <p class="contacto__card-title">Canales de atención</p>
        <ul class="channels">
          <?php foreach ($channels as $channel): ?>
          <li>
            <a class="channel" href="<?= e($channel['href']) ?>"<?= $channel['external'] ? ' target="_blank" rel="noopener noreferrer"' : '' ?>>
              <span class="channel__icon" aria-hidden="true">
                <?= icon($channel['icon'], 20) ?>
              </span>
              <span class="channel__body">
                <span class="channel__label"><?= e($channel['label']) ?></span>
                <span class="channel__value"><?= e($channel['value']) ?></span>
              </span>
              <?= icon('arrow-right', 18) ?>
            </a>
          </li>
          <?php endforeach; ?>
        </ul>

        <a class="btn btn--outline contacto__saldo" href="<?= e($site['saldoUrl']) ?>" target="_blank" rel="noopener noreferrer">
          Consultar Saldo
        </a>
      </div>
    </div>
  </div>
</section>
</app-contacto>
