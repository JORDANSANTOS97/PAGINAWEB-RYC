<?php
$site = ryc_data('site');
$whatsappUrl = wa_link('Hola, quiero radicar una PQRSF con R&C.');
$kinds = [
    [
        'name' => 'Petición',
        'text' => 'Solicitud de servicios o de información relacionada con los servicios prestados por R&C, o cualquier manifestación del usuario en relación con sus derechos.',
    ],
    [
        'name' => 'Queja',
        'text' => 'Inconformidad por la actuación o el comportamiento de un funcionario o colaborador de R&C, o por la atención recibida.',
    ],
    [
        'name' => 'Reclamo',
        'text' => 'Inconformidad relacionada con la prestación del servicio, el contrato, la facturación o la calidad del servicio, con la que buscas una solución.',
    ],
    [
        'name' => 'Sugerencia',
        'text' => 'Propuesta para mejorar la calidad de los servicios o la atención que presta R&C.',
    ],
    [
        'name' => 'Felicitación',
        'text' => 'Reconocimiento al buen servicio o a la atención recibida por parte de nuestro equipo.',
    ],
];
$channels = [
    [
        'icon' => 'whatsapp',
        'label' => 'WhatsApp',
        'value' => $site['whatsappDisplay'],
        'href' => $whatsappUrl,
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
        'label' => 'Correo electrónico',
        'value' => $site['email'],
        'href' => 'mailto:' . $site['email'] . '?subject=' . rawurlencode('PQRSF — ' . $site['name']),
        'external' => false,
    ],
    [
        'icon' => 'map-pin',
        'label' => 'Dirección',
        'value' => $site['address']['street'] . ', ' . $site['address']['city'] . ', ' . $site['address']['region'],
        'href' => 'https://maps.google.com/?q=' . rawurlencode($site['address']['full']),
        'external' => true,
    ],
];
?>
<app-pqrs data-comp="pqrs">
<?php page_hero('Atención al usuario', 'PQRSF', 'Radica tu Petición, Queja, Reclamo, Sugerencia o Felicitación. Te entregamos un número de radicado y respondemos en los términos legales.'); ?>

<section class="section pqrs">
  <div class="container pqrs__grid">
    <div class="pqrs__main">
      <div id="formulario" class="pqrs__form-card">
        <span class="badge">Formulario en línea</span>
        <h2>Radica tu PQRSF</h2>
        <p class="pqrs__form-lead">
          Completa el formulario con tus datos de contacto y el detalle de tu solicitud. Al
          enviarlo recibirás la confirmación por correo electrónico.
        </p>

        <ul class="pqrs__channels">
          <?php foreach ($channels as $channel): ?>
          <li>
            <a class="channel" href="<?= e($channel['href']) ?>"<?= $channel['external'] ? ' target="_blank" rel="noopener noreferrer"' : '' ?>>
              <span class="channel__icon" aria-hidden="true">
                <?= icon($channel['icon'], 18) ?>
              </span>
              <span class="channel__body">
                <span class="channel__label"><?= e($channel['label']) ?></span>
                <span class="channel__value"><?= e($channel['value']) ?></span>
              </span>
              <?= icon('arrow-right', 16) ?>
            </a>
          </li>
          <?php endforeach; ?>
        </ul>
      </div>

      <div class="pqrs__legal">
        <?= icon('shield', 20) ?>
        <p>
          <strong>Recuerda:</strong> puedes presentar PQR por cualquiera de nuestros canales, sin
          abogado y sin que el pago de la factura sea requisito. Guarda el número de radicado
          (CUN) para consultar el estado de tu solicitud.
        </p>
        <a class="pqrs__legal-link" href="<?= e(url('/regimen-de-proteccion')) ?>">
          Conoce el régimen de protección al usuario
          <?= icon('arrow-right', 16) ?>
        </a>
      </div>
    </div>

    <aside class="pqrs__aside" aria-label="Información sobre PQRSF">
      <section class="pqrs__box">
        <h2>¿Qué tipo de solicitud tienes?</h2>
        <dl class="kinds">
          <?php foreach ($kinds as $kind): ?>
          <div class="kind">
            <dt><?= e($kind['name']) ?></dt>
            <dd><?= e($kind['text']) ?></dd>
          </div>
          <?php endforeach; ?>
        </dl>
      </section>

      <section class="pqrs__box">
        <h2>Canales de atención</h2>
        <p class="pqrs__box-text">
          Te atendemos por WhatsApp, teléfono y correo electrónico, o de forma presencial en
          nuestra sede de Cúcuta.
        </p>
        <ul class="pqrs__links">
          <li>
            <a href="<?= e(url('/regimen-de-proteccion')) ?>">
              <?= icon('file', 16) ?>
              Régimen de protección al usuario
            </a>
          </li>
          <li>
            <a href="<?= e(url('/tratamiento-de-datos')) ?>">
              <?= icon('shield', 16) ?>
              Política de tratamiento de datos
            </a>
          </li>
          <li>
            <a href="<?= e(url('/ley-1336-de-2009')) ?>">
              <?= icon('shield', 16) ?>
              Ley 1336 de 2009
            </a>
          </li>
        </ul>
      </section>
    </aside>
  </div>
</section>
</app-pqrs>
