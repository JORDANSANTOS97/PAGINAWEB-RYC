<?php
$data = ryc_data();
$pages = $data['legal_pages'];
$page = $pages[$legalSlug] ?? $pages['internet-sano'];

$relatedLinks = [
    'internet-sano' => [
        ['label' => 'Ley 1336 de 2009', 'path' => '/ley-1336-de-2009', 'icon' => 'file'],
        ['label' => 'Seguridad en la Red', 'path' => '/seguridad-en-la-red', 'icon' => 'shield'],
        ['label' => 'Régimen de protección al usuario', 'path' => '/regimen-de-proteccion', 'icon' => 'shield'],
        ['label' => 'Radicar una PQRSF', 'path' => '/pqrs', 'icon' => 'file'],
    ],
    'ley-1336-de-2009' => [
        ['label' => 'Internet Sano', 'path' => '/internet-sano', 'icon' => 'shield'],
        ['label' => 'Seguridad en la Red', 'path' => '/seguridad-en-la-red', 'icon' => 'shield'],
        ['label' => 'Modelo de contrato', 'path' => '/modelo-de-contrato', 'icon' => 'file'],
        ['label' => 'Radicar una PQRSF', 'path' => '/pqrs', 'icon' => 'file'],
    ],
    'seguridad-en-la-red' => [
        ['label' => 'Internet Sano', 'path' => '/internet-sano', 'icon' => 'shield'],
        ['label' => 'Ley 1336 de 2009', 'path' => '/ley-1336-de-2009', 'icon' => 'file'],
        ['label' => 'Política de Tratamiento de Datos', 'path' => '/tratamiento-de-datos', 'icon' => 'shield'],
        ['label' => 'Radicar una PQRSF', 'path' => '/pqrs', 'icon' => 'file'],
    ],
    'tratamiento-de-datos' => [
        ['label' => 'Régimen de protección al usuario', 'path' => '/regimen-de-proteccion', 'icon' => 'shield'],
        ['label' => 'Modelo de contrato', 'path' => '/modelo-de-contrato', 'icon' => 'file'],
        ['label' => 'Seguridad en la Red', 'path' => '/seguridad-en-la-red', 'icon' => 'shield'],
        ['label' => 'Radicar una PQRSF', 'path' => '/pqrs', 'icon' => 'file'],
    ],
    'como-llegamos-a-tu-hogar' => [
        ['label' => 'Zonas de cobertura', 'path' => '/cobertura', 'icon' => 'map-pin'],
        ['label' => 'Test de velocidad', 'path' => '/velocidad', 'icon' => 'gauge'],
        ['label' => 'Régimen de protección al usuario', 'path' => '/regimen-de-proteccion', 'icon' => 'shield'],
        ['label' => 'Radicar una PQRSF', 'path' => '/pqrs', 'icon' => 'file'],
    ],
    'regimen-de-proteccion' => [
        ['label' => 'Política de Tratamiento de Datos', 'path' => '/tratamiento-de-datos', 'icon' => 'shield'],
        ['label' => 'Modelo de contrato', 'path' => '/modelo-de-contrato', 'icon' => 'file'],
        ['label' => 'Test de velocidad', 'path' => '/velocidad', 'icon' => 'gauge'],
        ['label' => 'Radicar una PQRSF', 'path' => '/pqrs', 'icon' => 'file'],
    ],
    'modelo-de-contrato' => [
        ['label' => 'Régimen de protección al usuario', 'path' => '/regimen-de-proteccion', 'icon' => 'shield'],
        ['label' => 'Política de Tratamiento de Datos', 'path' => '/tratamiento-de-datos', 'icon' => 'shield'],
        ['label' => '¿Cómo llegamos a tu hogar?', 'path' => '/como-llegamos-a-tu-hogar', 'icon' => 'wifi'],
        ['label' => 'Radicar una PQRSF', 'path' => '/pqrs', 'icon' => 'file'],
    ],
];
$related = $relatedLinks[$legalSlug] ?? [];
$helpUrl = wa_link('Hola, tengo una duda sobre la información legal publicada en la página web de R&C.');
?>
<app-legal-page data-comp="legal-page">
<?php page_hero($page['eyebrow'], $page['title'], $page['lead']); ?>

<section class="section legal">
  <div class="container legal__grid">
    <div class="legal__main">
      <?php foreach ($page['sections'] as $section): ?>
      <section class="legal-section" id="<?= e($section['id']) ?>">
        <h2><?= e($section['title']) ?></h2>

        <?php foreach (($section['paragraphs'] ?? []) as $paragraph): ?>
        <p class="legal-section__p"><?= e($paragraph) ?></p>
        <?php endforeach; ?>

        <?php if (!empty($section['items'])): $ordered = ($section['ordered'] ?? false) === true; ?>
        <ul class="legal-list<?= $ordered ? ' legal-list--ordered' : '' ?>">
          <?php foreach ($section['items'] as $itemIndex => $item): ?>
          <li>
            <?php if ($ordered): ?>
            <span class="legal-list__num" aria-hidden="true"><?= $itemIndex + 1 ?></span>
            <?php else: ?>
            <span class="legal-list__check" aria-hidden="true">
              <?= icon('check', 13) ?>
            </span>
            <?php endif; ?>
            <span><?= e($item) ?></span>
          </li>
          <?php endforeach; ?>
        </ul>
        <?php endif; ?>

        <?php if (!empty($section['note'])): ?>
        <p class="legal-note">
          <?= icon('shield', 18) ?>
          <span><?= e($section['note']) ?></span>
        </p>
        <?php endif; ?>

        <?php if (!empty($section['resources'])): ?>
          <?php resource_list($section['resources']); ?>
        <?php endif; ?>
      </section>
      <?php endforeach; ?>

      <?php if (!empty($page['resources'])): ?>
      <div class="legal-downloads">
        <h2>Documentos y enlaces oficiales</h2>
        <?php resource_list($page['resources']); ?>
      </div>
      <?php endif; ?>

      <div class="legal-help">
        <div>
          <strong>¿Tienes dudas sobre esta información?</strong>
          <span>Escríbenos y te orientamos por el canal que prefieras.</span>
        </div>
        <a class="btn btn--primary btn--sm" href="<?= e($helpUrl) ?>" target="_blank" rel="noopener noreferrer">
          <?= icon('whatsapp', 16) ?>
          Escribir por WhatsApp
        </a>
      </div>
    </div>

    <aside class="legal__aside" aria-label="Contenido y enlaces de la página">
      <nav class="legal__box" aria-labelledby="legal-toc-title">
        <h2 id="legal-toc-title">En esta página</h2>
        <ol class="legal__toc">
          <?php foreach ($page['sections'] as $sectionIndex => $section): ?>
          <li>
            <a href="#<?= e($section['id']) ?>">
              <span class="legal__toc-num" aria-hidden="true"><?= $sectionIndex + 1 ?></span>
              <span><?= e($section['title']) ?></span>
            </a>
          </li>
          <?php endforeach; ?>
        </ol>
      </nav>

      <?php if (count($related) > 0): ?>
      <section class="legal__box" aria-labelledby="legal-related-title">
        <h2 id="legal-related-title">Información relacionada</h2>
        <p class="legal__box-text">
          Otros documentos y servicios que complementan esta información.
        </p>
        <ul class="legal__links">
          <?php foreach ($related as $link): ?>
          <li>
            <a href="<?= e(url($link['path'])) ?>">
              <?= icon($link['icon'], 16) ?>
              <?= e($link['label']) ?>
            </a>
          </li>
          <?php endforeach; ?>
        </ul>
      </section>
      <?php endif; ?>
    </aside>
  </div>
</section>
</app-legal-page>
