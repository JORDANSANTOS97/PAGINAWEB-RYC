<?php
$site = ryc_data('site');
$plans = ryc_data('plans');
$places = ryc_data('coverage_places');
$legalLinks = ryc_data('legal_links');
$whatsappUrl = wa_link(ryc_data('wa_default_message'));
$isHome = ($route ?? '/') === '/';
?>
<app-header data-comp="header">
  <header class="site-header">
    <div class="site-header__inner container">
      <a class="site-header__brand" href="<?= e(url('/')) ?>" aria-label="R&amp;C Redes y Comunicaciones — ir al inicio">
        <?= logo('color', 'site-header__logo') ?>
      </a>

      <nav class="site-nav" aria-label="Navegación principal">
        <ul class="site-nav__list">
          <li class="site-nav__item">
            <a class="<?= e(nav_class($isHome)) ?>" href="<?= e(url('/')) ?>">Inicio</a>
          </li>
          <li class="site-nav__item">
            <a class="site-nav__link" href="<?= e(url('/') . '#nosotros') ?>">Nosotros</a>
          </li>

          <li class="site-nav__item" data-menu-item="planes">
            <button type="button" class="site-nav__link site-nav__trigger" aria-expanded="false" aria-controls="menu-planes" data-menu-trigger="planes">
              Planes
              <?= icon('chevron-down', 14) ?>
            </button>
            <div id="menu-planes" class="nav-panel nav-panel--wide" hidden>
              <div class="nav-panel__col">
                <p class="nav-panel__title">Planes de internet</p>
                <ul class="nav-panel__list">
                  <?php foreach ($plans as $plan): ?>
                  <li>
                    <a class="nav-panel__link" href="<?= e(url('/') . '#planes') ?>">
                      <span class="nav-panel__strong"><?= e($plan['name']) ?></span>
                      <span class="nav-panel__meta"><?= e((string) $plan['speedMbps']) ?> Mbps</span>
                    </a>
                  </li>
                  <?php endforeach; ?>
                </ul>
              </div>
              <div class="nav-panel__col">
                <p class="nav-panel__title">Cobertura</p>
                <ul class="nav-panel__list nav-panel__list--grid">
                  <?php foreach ($places as $place): ?>
                  <li>
                    <a class="nav-panel__link nav-panel__link--compact" href="<?= e(url('/cobertura')) ?>"><?= e($place['name']) ?></a>
                  </li>
                  <?php endforeach; ?>
                </ul>
              </div>
            </div>
          </li>

          <li class="site-nav__item" data-menu-item="servicios">
            <button type="button" class="site-nav__link site-nav__trigger" aria-expanded="false" aria-controls="menu-servicios" data-menu-trigger="servicios">
              Servicios
              <?= icon('chevron-down', 14) ?>
            </button>
            <div id="menu-servicios" class="nav-panel" hidden>
              <ul class="nav-panel__list">
                <li>
                  <a class="nav-panel__link" href="<?= e(url('/servicios')) ?>">
                    <span class="nav-panel__strong">Servicios Profesionales</span>
                    <span class="nav-panel__meta">Redes, CCTV y telecomunicaciones</span>
                  </a>
                </li>
                <li>
                  <a class="nav-panel__link" href="<?= e(url('/software')) ?>">
                    <span class="nav-panel__strong">Software a la medida</span>
                    <span class="nav-panel__meta">Webs, plataformas e infraestructura</span>
                  </a>
                </li>
              </ul>
            </div>
          </li>

          <li class="site-nav__item" data-menu-item="informacion">
            <button type="button" class="site-nav__link site-nav__trigger" aria-expanded="false" aria-controls="menu-informacion" data-menu-trigger="informacion">
              Información
              <?= icon('chevron-down', 14) ?>
            </button>
            <div id="menu-informacion" class="nav-panel nav-panel--legal" hidden>
              <ul class="nav-panel__list">
                <?php foreach ($legalLinks as $link): ?>
                <li>
                  <a class="nav-panel__link nav-panel__link--compact" href="<?= e(url($link['path'])) ?>"><?= e($link['label']) ?></a>
                </li>
                <?php endforeach; ?>
              </ul>
            </div>
          </li>

          <li class="site-nav__item">
            <a class="<?= e(nav_class(($route ?? '') === '/pqrs')) ?>" href="<?= e(url('/pqrs')) ?>">PQRSF</a>
          </li>
          <li class="site-nav__item">
            <a class="<?= e(nav_class(($route ?? '') === '/velocidad')) ?>" href="<?= e(url('/velocidad')) ?>">Test de Velocidad</a>
          </li>
        </ul>
      </nav>

      <div class="site-header__actions">
        <a class="btn btn--primary btn--sm site-header__cta" href="<?= e($site['saldoUrl']) ?>" target="_blank" rel="noopener noreferrer">
          Consultar Saldo
        </a>
        <button type="button" class="site-header__burger" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Abrir menú de navegación" data-drawer-open>
          <?= icon('menu', 26) ?>
        </button>
      </div>
    </div>
  </header>

  <div class="drawer-backdrop" aria-hidden="true" data-drawer-backdrop hidden></div>
  <aside id="mobile-drawer" class="drawer" role="dialog" aria-modal="true" aria-label="Menú de navegación" tabindex="-1" data-drawer hidden>
    <div class="drawer__head">
      <?= logo('color', 'drawer__logo') ?>
      <button type="button" class="drawer__close" aria-label="Cerrar menú de navegación" data-drawer-close>
        <?= icon('close', 24) ?>
      </button>
    </div>

    <nav aria-label="Navegación móvil">
      <ul class="drawer__list">
        <li>
          <a class="drawer__link" href="<?= e(url('/')) ?>" data-drawer-link>Inicio</a>
        </li>
        <li>
          <a class="drawer__link" href="<?= e(url('/') . '#nosotros') ?>" data-drawer-link>Nosotros</a>
        </li>

        <li>
          <button type="button" class="drawer__link drawer__toggle" aria-expanded="false" data-drawer-toggle="planes">
            Planes
            <?= icon('chevron-down', 18) ?>
          </button>
          <ul class="drawer__sublist" data-drawer-section="planes" hidden>
            <li>
              <a class="drawer__sublink drawer__sublink--strong" href="<?= e(url('/') . '#planes') ?>" data-drawer-link>Ver planes de internet</a>
            </li>
            <?php foreach ($places as $place): ?>
            <li>
              <a class="drawer__sublink" href="<?= e(url('/cobertura')) ?>" data-drawer-link><?= e($place['name']) ?></a>
            </li>
            <?php endforeach; ?>
          </ul>
        </li>

        <li>
          <button type="button" class="drawer__link drawer__toggle" aria-expanded="false" data-drawer-toggle="servicios">
            Servicios
            <?= icon('chevron-down', 18) ?>
          </button>
          <ul class="drawer__sublist" data-drawer-section="servicios" hidden>
            <li>
              <a class="drawer__sublink drawer__sublink--strong" href="<?= e(url('/servicios')) ?>" data-drawer-link>Servicios Profesionales</a>
            </li>
            <li>
              <a class="drawer__sublink drawer__sublink--strong" href="<?= e(url('/software')) ?>" data-drawer-link>Software a la medida</a>
            </li>
          </ul>
        </li>

        <li>
          <button type="button" class="drawer__link drawer__toggle" aria-expanded="false" data-drawer-toggle="informacion">
            Información
            <?= icon('chevron-down', 18) ?>
          </button>
          <ul class="drawer__sublist" data-drawer-section="informacion" hidden>
            <?php foreach ($legalLinks as $link): ?>
            <li>
              <a class="drawer__sublink" href="<?= e(url($link['path'])) ?>" data-drawer-link><?= e($link['label']) ?></a>
            </li>
            <?php endforeach; ?>
          </ul>
        </li>

        <li>
          <a class="drawer__link" href="<?= e(url('/velocidad')) ?>" data-drawer-link>Test de Velocidad</a>
        </li>
      </ul>
    </nav>

    <div class="drawer__cta">
      <a class="btn btn--primary" href="<?= e($site['saldoUrl']) ?>" target="_blank" rel="noopener noreferrer" data-drawer-link>Consultar Saldo</a>
      <a class="btn btn--outline" href="<?= e($whatsappUrl) ?>" target="_blank" rel="noopener noreferrer" data-drawer-link>
        <?= icon('whatsapp', 18) ?>
        WhatsApp
      </a>
    </div>
  </aside>
</app-header>
