<?php
$site = ryc_data('site');
$services = ryc_data('services');
$legalLinks = ryc_data('legal_links');
$quickLinks = [
    ['label' => 'Inicio', 'link' => '/', 'fragment' => null],
    ['label' => 'Nosotros', 'link' => '/', 'fragment' => 'nosotros'],
    ['label' => 'Planes de internet', 'link' => '/', 'fragment' => 'planes'],
    ['label' => 'Soluciones', 'link' => '/', 'fragment' => 'soluciones'],
    ['label' => 'Cómo trabajamos', 'link' => '/', 'fragment' => 'proceso'],
    ['label' => 'Cobertura', 'link' => '/cobertura', 'fragment' => null],
    ['label' => 'Test de velocidad', 'link' => '/velocidad', 'fragment' => null],
    ['label' => 'PQRSF', 'link' => '/pqrs', 'fragment' => null],
];
?>
<app-footer data-comp="footer">
  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="site-footer__brand">
        <a class="site-footer__logo-link" href="<?= e(url('/')) ?>" aria-label="R&amp;C Redes y Comunicaciones — inicio">
          <?= logo('white', 'site-footer__logo') ?>
        </a>
        <p class="site-footer__lead">
          Operador de telecomunicaciones en Cúcuta y Norte de Santander. Internet por fibra óptica,
          infraestructura de red, software a la medida y servicios TI para hogares y empresas.
        </p>

        <ul class="site-footer__social" aria-label="Redes sociales">
          <li>
            <a class="site-footer__social-link" href="<?= e($site['social']['facebook']) ?>" target="_blank" rel="noopener noreferrer" aria-label="R&amp;C Redes y Comunicaciones en Facebook (abre en una pestaña nueva)">
              <?= icon('facebook', 18) ?>
            </a>
          </li>
          <li>
            <a class="site-footer__social-link" href="<?= e($site['social']['tiktok']) ?>" target="_blank" rel="noopener noreferrer" aria-label="R&amp;C Redes y Comunicaciones en TikTok (abre en una pestaña nueva)">
              <?= icon('tiktok', 18) ?>
            </a>
          </li>
        </ul>

        <ul class="site-footer__contact">
          <li>
            <?= icon('map-pin', 18) ?>
            <span>
              <?= e($site['address']['street']) ?><br />
              <?= e($site['address']['city']) ?>, <?= e($site['address']['region']) ?>
            </span>
          </li>
          <li>
            <?= icon('phone', 18) ?>
            <a href="tel:<?= e($site['phoneTel']) ?>"><?= e($site['whatsappDisplay']) ?></a>
          </li>
          <li>
            <?= icon('mail', 18) ?>
            <a href="mailto:<?= e($site['email']) ?>"><?= e($site['email']) ?></a>
          </li>
        </ul>
      </div>

      <nav class="site-footer__col" aria-label="Enlaces rápidos">
        <p class="site-footer__title">Enlaces rápidos</p>
        <ul class="site-footer__list">
          <?php foreach ($quickLinks as $item): ?>
          <li>
            <a class="site-footer__link" href="<?= e(url($item['link']) . ($item['fragment'] ? '#' . $item['fragment'] : '')) ?>"><?= e($item['label']) ?></a>
          </li>
          <?php endforeach; ?>
        </ul>
      </nav>

      <nav class="site-footer__col" aria-label="Servicios profesionales">
        <p class="site-footer__title">Servicios</p>
        <ul class="site-footer__list">
          <?php foreach ($services as $service): ?>
          <li>
            <a class="site-footer__link" href="<?= e(url('/servicios') . '#servicio-' . $service['id']) ?>"><?= e($service['title']) ?></a>
          </li>
          <?php endforeach; ?>
          <li>
            <a class="site-footer__link" href="<?= e($site['softwareUrl']) ?>" target="_blank" rel="noopener noreferrer">
              Software a la medida
              <?= icon('external', 13) ?>
            </a>
          </li>
        </ul>
      </nav>

      <nav class="site-footer__col" aria-label="Información legal">
        <p class="site-footer__title">Información</p>
        <ul class="site-footer__list">
          <?php foreach ($legalLinks as $link): ?>
          <li>
            <a class="site-footer__link" href="<?= e(url($link['path'])) ?>"><?= e($link['label']) ?></a>
          </li>
          <?php endforeach; ?>
        </ul>
        <a class="btn btn--secondary btn--sm site-footer__saldo" href="<?= e($site['saldoUrl']) ?>" target="_blank" rel="noopener noreferrer">
          Consultar Saldo
        </a>
      </nav>
    </div>

    <div class="site-footer__bottom">
      <div class="container site-footer__bottom-inner">
        <p>© 2024 RYC SAS. Todos los derechos reservados.</p>
        <div class="site-footer__bottom-meta">
          <p class="site-footer__bottom-place">Cúcuta, Norte de Santander — Colombia</p>
          <p class="site-footer__status" role="status" aria-live="polite">
            <?= signal_bars('checking') ?>
            <span>Estado de red</span>
          </p>
        </div>
      </div>
    </div>
  </footer>
</app-footer>
