<?php
declare(strict_types=1);

/**
 * Utilidades de la aplicación PHP de RYC SAS.
 * Replica la lógica de presentación de la web original (Angular) sin dependencias externas.
 */

/** Devuelve un bloque de datos de la configuración original. */
function ryc_data(?string $key = null)
{
    static $data = null;
    if ($data === null) {
        $data = require __DIR__ . '/data.php';
    }
    if ($key === null) {
        return $data;
    }
    return $data[$key] ?? null;
}

/** Escapa texto para HTML. */
function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** URL interna siempre relativa a la raíz del dominio. */
function url(string $path = '/'): string
{
    if (preg_match('#^(https?:|mailto:|tel:|data:|javascript:)#i', $path) || str_starts_with($path, '//')) {
        return $path;
    }
    if ($path === '' || $path === '/') {
        return '/';
    }
    if ($path[0] !== '/') {
        $path = '/' . $path;
    }
    return $path;
}

/** URL de un recurso estático. */
function asset(string $path): string
{
    return url($path);
}

/** Enlace de WhatsApp con el número corporativo único (+57 318 098 3544). */
function wa_link(string $texto): string
{
    $site = ryc_data('site');
    return 'https://wa.me/' . $site['whatsapp'] . '?text=' . rawurlencode($texto);
}

/** Registro de iconos SVG (trazos 24×24). */
function ryc_icons(): array
{
    static $icons = null;
    if ($icons !== null) {
        return $icons;
    }
    $icons = [
        'menu' => '<path d="M4 7h16M4 12h16M4 17h16"/>',
        'close' => '<path d="M6 6l12 12M18 6L6 18"/>',
        'chevron-down' => '<path d="M6 9l6 6 6-6"/>',
        'arrow-right' => '<path d="M5 12h14M13 6l6 6-6 6"/>',
        'arrow-up' => '<path d="M12 19V5M6 11l6-6 6 6"/>',
        'download' => '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
        'upload' => '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
        'external' => '<path d="M14 5h5v5M19 5l-8 8M11 5H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>',
        'check' => '<path d="M5 12l5 5L20 7"/>',
        'phone' => '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
        'mail' => '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
        'map-pin' => '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
        'clock' => '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        'whatsapp' => '<path fill="currentColor" stroke="none" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.7 4.9-1.3A10 10 0 1 0 12.04 2zm0 18.1a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3a8.1 8.1 0 1 1 6.7 3.6zm4.5-6c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2a.4.4 0 0 0 0-.4c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.6 11.5 11.5 0 0 0 4.4 3.9c1.6.6 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z"/>',
        'gauge' => '<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 14l4-4"/><circle cx="12" cy="15" r="1.5"/>',
        'wifi' => '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor" stroke="none"/>',
        'shield' => '<path d="M12 3l8 3v6c0 4.6-3.4 7.7-8 9-4.6-1.3-8-4.4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
        'layers' => '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
        'code' => '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
        'headset' => '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M20 19a4 4 0 0 1-4 3h-3"/>',
        'building' => '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M15 9h3a2 2 0 0 1 2 2v10M2 21h20M8 7h3M8 11h3M8 15h3"/>',
        'file' => '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
        'copy' => '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
        'sparkles' => '<path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"/><path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
        'users' => '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5a3.5 3.5 0 0 1 0 7M17.5 14.5a6 6 0 0 1 4 5.5"/>',
        'router' => '<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 16.5h.01M11 16.5h.01M7 5l5 4 5-4"/>',
        'facebook' => '<path fill="currentColor" stroke="none" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/>',
        'tiktok' => '<path fill="currentColor" stroke="none" d="M16.6 3c.4 2.1 1.7 3.6 3.9 3.9v2.6c-1.5.1-2.9-.4-4-1.2v6.4a5.9 5.9 0 1 1-5.3-5.9v2.8a3.1 3.1 0 1 0 2.6 3.1V3z"/>',
        'wrench' => '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
        'camera' => '<path d="M3 8l14-5 2 5-14 5z"/><path d="M9 12v5h4"/><circle cx="18" cy="16" r="3"/>',
    ];
    return $icons;
}

/** Renderiza el icono SVG como componente ligero (mismo DOM que <app-icon>). */
function icon(string $name, int $size = 20, string $class = ''): string
{
    $icons = ryc_icons();
    $inner = $icons[$name] ?? '';
    $classAttr = $class !== '' ? ' class="' . e($class) . '"' : '';
    return '<app-icon data-comp="icon"' . $classAttr . '><span class="icon"><svg width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' . $inner . '</svg></span></app-icon>';
}

/** Logotipo oficial de R&C (color o blanco). */
function logo(string $variant = 'color', string $class = '', string $alt = 'R&C Redes y Comunicaciones'): string
{
    $site = ryc_data('site');
    $src = $variant === 'white' ? asset('/assets/img/logo-ryc-white.png') : asset('/assets/img/logo-ryc.png');
    $imgClass = $variant === 'white' ? ' class="logo--white"' : '';
    $hostClass = $class !== '' ? ' class="' . e($class) . '"' : '';
    return '<app-logo data-comp="logo"' . $hostClass . '><img src="' . e($src) . '" width="348" height="166" alt="' . e($alt) . '"' . $imgClass . ' decoding="async" /></app-logo>';
}

/** Indicador de barras de señal. */
function signal_bars(string $state = 'online'): string
{
    $state = in_array($state, ['online', 'offline', 'checking', 'active'], true) ? $state : 'online';
    return '<app-signal-bars data-comp="signal-bars"><span class="signal-bars signal-bars--' . e($state) . '" aria-hidden="true"><span></span><span></span><span></span><span></span></span></app-signal-bars>';
}

/** Cabecera compacta de páginas internas. */
function page_hero(string $eyebrow, string $title, string $lead = ''): void
{
    ?>
<app-page-hero data-comp="page-hero">
  <section class="page-hero">
    <div class="container page-hero__inner">
      <nav class="page-hero__crumbs" aria-label="Ruta de navegación">
        <a href="<?= e(url('/')) ?>">Inicio</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page"><?= e($title) ?></span>
      </nav>
      <?php if ($eyebrow !== ''): ?>
      <span class="badge badge--glass"><?= e($eyebrow) ?></span>
      <?php endif; ?>
      <h1><?= e($title) ?></h1>
      <?php if ($lead !== ''): ?>
      <p class="page-hero__lead"><?= e($lead) ?></p>
      <?php endif; ?>
    </div>
  </section>
</app-page-hero>
<?php
}

/** Encabezado editorial de sección: badge + h2 + descripción. */
function section_heading(string $eyebrow, string $title, string $description = '', string $align = 'left', string $tone = 'light'): void
{
    $classes = 'section-heading';
    if ($align === 'center') {
        $classes .= ' section-heading--center';
    }
    if ($tone === 'dark') {
        $classes .= ' section-heading--dark';
    }
    ?>
<app-section-heading data-comp="section-heading">
  <div class="<?= e($classes) ?>">
    <?php if ($eyebrow !== ''): ?>
    <span class="badge section-heading__eyebrow"><?= e($eyebrow) ?></span>
    <?php endif; ?>
    <h2 class="section-heading__title"><?= e($title) ?></h2>
    <?php if ($description !== ''): ?>
    <p class="section-heading__desc"><?= e($description) ?></p>
    <?php endif; ?>
  </div>
</app-section-heading>
<?php
}

/** Lista de recursos legales: enlaces internos, externos y descargas. */
function resource_list(array $resources): void
{
    ?>
<app-resource-list data-comp="resource-list">
  <ul class="res-list">
    <?php foreach ($resources as $res):
        $href = $res['href'];
        $isRouter = str_starts_with($href, '/') && !str_contains($href, '#');
        $opensNewTab = str_starts_with($href, 'http');
        $iconFor = !empty($res['download']) ? 'file' : ($isRouter ? 'arrow-right' : 'external');
        ?>
    <li>
      <?php if ($isRouter): ?>
      <a class="res" href="<?= e(url($href)) ?>">
      <?php else: ?>
      <a class="res" href="<?= e($href) ?>"<?= $opensNewTab ? ' target="_blank" rel="noopener noreferrer"' : '' ?>>
      <?php endif; ?>
        <span class="res__icon" aria-hidden="true">
          <?= icon($iconFor, 18) ?>
        </span>
        <span class="res__body">
          <span class="res__label"><?= e($res['label']) ?></span>
          <?php if (!empty($res['description'])): ?>
          <span class="res__desc"><?= e($res['description']) ?></span>
          <?php endif; ?>
        </span>
        <?= icon('arrow-right', 16, 'res__arrow') ?>
      </a>
    </li>
    <?php endforeach; ?>
  </ul>
</app-resource-list>
<?php
}

/** Resuelve los metadatos SEO de la ruta actual. */
function seo_for_route(string $route): array
{
    $data = ryc_data();
    $legalPages = $data['legal_pages'] ?? [];
    $legalSlug = trim($route, '/');
    if (isset($legalPages[$legalSlug])) {
        return $data['legal_seo'][$legalSlug] ?? $data['seo_meta']['home'];
    }
    $map = [
        '/servicios' => 'servicios',
        '/cobertura' => 'cobertura',
        '/velocidad' => 'velocidad',
        '/pqrs' => 'pqrs',
        '/' => 'home',
        '/software' => 'home', // La ruta original no define metadatos propios y usa los de inicio.
    ];
    $key = $map[$route] ?? 'home';
    return $data['seo_meta'][$key] ?? $data['seo_meta']['home'];
}

/** Título visible de la pestaña para la ruta. */
function title_for_route(string $route, array $seo): string
{
    if ($route === '/software') {
        return 'Software a la medida | Enlineate';
    }
    return $seo['title'];
}

/** Construye el grafo JSON-LD tal como lo hacía SeoService. */
function build_json_ld(array $seo): array
{
    $site = ryc_data('site');
    $plans = ryc_data('plans');
    $services = ryc_data('services');
    $siteUrl = $site['url'];

    $absoluteUrl = static function (string $path) use ($siteUrl): string {
        if (preg_match('#^https?://#i', $path)) {
            return $path;
        }
        return $siteUrl . (str_starts_with($path, '/') ? $path : '/' . $path);
    };

    $url = $absoluteUrl($seo['path']);
    $image = $absoluteUrl($site['ogImage']);
    $organizationId = $siteUrl . '/#organization';
    $websiteId = $siteUrl . '/#website';
    $webpageId = $url . '#webpage';
    $breadcrumbId = $url . '#breadcrumb';

    $organization = [
        '@type' => ['Organization', 'LocalBusiness'],
        '@id' => $organizationId,
        'name' => $site['name'],
        'legalName' => $site['name'],
        'alternateName' => $site['alternateNames'],
        'description' => 'Operador de telecomunicaciones en Cúcuta: internet por fibra óptica para hogares y empresas, infraestructura de red, software a la medida y soporte técnico.',
        'url' => $siteUrl . '/',
        'logo' => [
            '@type' => 'ImageObject',
            'url' => $absoluteUrl('/assets/img/icon-512.png'),
            'width' => 512,
            'height' => 512,
        ],
        'image' => $image,
        'email' => $site['email'],
        'telephone' => $site['phoneTel'],
        'address' => [
            '@type' => 'PostalAddress',
            'streetAddress' => $site['address']['street'],
            'addressLocality' => $site['address']['city'],
            'addressRegion' => $site['address']['region'],
            'addressCountry' => $site['address']['country'],
        ],
        'geo' => [
            '@type' => 'GeoCoordinates',
            'latitude' => $site['geo']['latitude'],
            'longitude' => $site['geo']['longitude'],
        ],
        'areaServed' => [
            ['@type' => 'City', 'name' => 'Cúcuta'],
            ['@type' => 'AdministrativeArea', 'name' => 'Norte de Santander'],
        ],
        'sameAs' => [$site['social']['facebook'], $site['social']['tiktok']],
        'contactPoint' => [
            [
                '@type' => 'ContactPoint',
                'contactType' => 'atención al cliente',
                'telephone' => $site['phoneTel'],
                'email' => $site['email'],
                'availableLanguage' => ['es-CO'],
                'areaServed' => 'CO',
            ],
        ],
    ];

    $website = [
        '@type' => 'WebSite',
        '@id' => $websiteId,
        'url' => $siteUrl . '/',
        'name' => $site['name'],
        'alternateName' => $site['alternateNames'],
        'inLanguage' => $site['language'],
        'publisher' => ['@id' => $organizationId],
    ];

    $breadcrumbs = $seo['breadcrumbs'] ?? [['name' => 'Inicio', 'path' => '/']];
    $breadcrumb = [
        '@type' => 'BreadcrumbList',
        '@id' => $breadcrumbId,
        'itemListElement' => [],
    ];
    foreach ($breadcrumbs as $index => $crumb) {
        $breadcrumb['itemListElement'][] = [
            '@type' => 'ListItem',
            'position' => $index + 1,
            'name' => $crumb['name'],
            'item' => $absoluteUrl($crumb['path']),
        ];
    }

    $webpage = [
        '@type' => 'WebPage',
        '@id' => $webpageId,
        'url' => $url,
        'name' => $seo['title'],
        'description' => $seo['description'],
        'inLanguage' => $site['language'],
        'isPartOf' => ['@id' => $websiteId],
        'about' => ['@id' => $organizationId],
        'publisher' => ['@id' => $organizationId],
        'breadcrumb' => ['@id' => $breadcrumbId],
        'primaryImageOfPage' => [
            '@type' => 'ImageObject',
            'url' => $image,
            'width' => 1200,
            'height' => 630,
        ],
    ];

    $graph = [$organization, $website, $webpage, $breadcrumb];

    if ($seo['path'] === '/') {
        $items = [];
        foreach ($plans as $plan) {
            $items[] = [
                '@type' => 'Offer',
                'name' => 'Plan ' . $plan['name'],
                'itemOffered' => [
                    '@type' => 'Service',
                    'name' => 'Internet por fibra óptica ' . $plan['speedMbps'] . ' Mbps',
                    'serviceType' => 'Internet por fibra óptica',
                    'provider' => ['@id' => $organizationId],
                    'areaServed' => 'Cúcuta y Norte de Santander',
                ],
            ];
        }
        foreach ($services as $service) {
            $items[] = [
                '@type' => 'Offer',
                'itemOffered' => [
                    '@type' => 'Service',
                    'name' => $service['title'],
                    'description' => $service['description'],
                    'serviceType' => $service['tag'],
                    'provider' => ['@id' => $organizationId],
                ],
            ];
        }
        $graph[] = [
            '@type' => 'OfferCatalog',
            '@id' => $siteUrl . '/#catalogo',
            'name' => 'Planes y servicios de RYC SAS',
            'itemListElement' => $items,
        ];
    }

    return [
        '@context' => 'https://schema.org',
        '@graph' => $graph,
    ];
}

/** Imprime todas las etiquetas SEO, Open Graph, Twitter Card y JSON-LD. */
function render_seo_head(array $seo, string $pageTitle): void
{
    $site = ryc_data('site');
    $url = $site['url'] . $seo['path'];
    $image = $site['url'] . $site['ogImage'];
    $robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    $alt = $site['name'] . ' — ' . $site['brandName'];
    $jsonLd = json_encode(build_json_ld($seo), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    ?>
    <title><?= e($pageTitle) ?></title>
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="description" content="<?= e($seo['description']) ?>" />
    <meta name="keywords" content="<?= e($seo['keywords']) ?>" />
    <meta name="robots" content="<?= e($robots) ?>" />
    <meta name="author" content="<?= e($site['name']) ?>" />
    <meta name="theme-color" content="#334EAC" />
    <meta name="color-scheme" content="light" />

    <meta property="og:site_name" content="<?= e($site['name']) ?>" />
    <meta property="og:locale" content="<?= e($site['locale']) ?>" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="<?= e($seo['title']) ?>" />
    <meta property="og:description" content="<?= e($seo['description']) ?>" />
    <meta property="og:url" content="<?= e($url) ?>" />
    <meta property="og:image" content="<?= e($image) ?>" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="<?= e($alt) ?>" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="<?= e($seo['title']) ?>" />
    <meta name="twitter:description" content="<?= e($seo['description']) ?>" />
    <meta name="twitter:image" content="<?= e($image) ?>" />
    <meta name="twitter:image:alt" content="<?= e($alt) ?>" />

    <link rel="canonical" href="<?= e($url) ?>" />
    <link rel="alternate" hreflang="es-CO" href="<?= e($url) ?>" />

    <link rel="icon" href="<?= e(asset('/favicon.ico')) ?>" sizes="any" />
    <link rel="icon" type="image/png" href="<?= e(asset('/assets/img/icon-192.png')) ?>" sizes="192x192" />
    <link rel="apple-touch-icon" href="<?= e(asset('/assets/img/apple-touch-icon.png')) ?>" />

    <link rel="preload" href="<?= e(asset('/assets/fonts/michroma-400.woff2')) ?>" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="<?= e(asset('/assets/fonts/inter-variable.woff2')) ?>" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="<?= e(asset('/assets/img/fondo-hero.webp')) ?>" as="image" fetchpriority="high" />
    <link rel="stylesheet" href="<?= e(asset('/assets/css/app.css')) ?>" />
    <script type="application/ld+json" id="ryc-jsonld"><?= $jsonLd ?></script>
<?php
}

/** Enlace de navegación principal con estado activo. */
function nav_class(bool $active, string $base = 'site-nav__link'): string
{
    return $base . ($active ? ' is-active' : '');
}
