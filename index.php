<?php
declare(strict_types=1);

/**
 * Front controller de la web PHP de RYC SAS.
 * Todas las rutas limpias pasan por aquí gracias a .htaccess.
 */

require __DIR__ . '/includes/functions.php';

// En el servidor integrado de PHP (desarrollo local), deja que los archivos
// estáticos reales se sirvan directamente manteniendo las rutas limpias.
if (PHP_SAPI === 'cli-server') {
    $cliPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
    if (!str_contains($cliPath, '..') && !str_ends_with($cliPath, '.php') && is_file(__DIR__ . $cliPath)) {
        return false;
    }
}

$data = ryc_data();
$legalPages = $data['legal_pages'] ?? [];
$staticRoutes = [
    '/' => __DIR__ . '/views/home.php',
    '/servicios' => __DIR__ . '/views/pages/servicios.php',
    '/software' => __DIR__ . '/views/pages/software.php',
    '/cobertura' => __DIR__ . '/views/pages/cobertura.php',
    '/velocidad' => __DIR__ . '/views/pages/velocidad.php',
    '/pqrs' => __DIR__ . '/views/pages/pqrs.php',
];

// Calcula la ruta solicitada (la web se sirve desde la raíz del dominio).
$requestPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$route = '/' . trim($requestPath, '/');
if ($route === '/index.php' || $route === '/.') {
    $route = '/';
}

$legalSlug = trim($route, '/');
$isLegal = isset($legalPages[$legalSlug]);
$isKnown = isset($staticRoutes[$route]) || $isLegal;

if (!$isKnown) {
    // Equivale al { path: '**', redirectTo: '' } de la aplicación original.
    header('Location: ' . url('/'), true, 302);
    exit;
}

$seo = seo_for_route($route);
$pageTitle = title_for_route($route, $seo);

header('Content-Type: text/html; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
?><!doctype html>
<html lang="es-CO">
<head>
    <meta charset="utf-8" />
<?php render_seo_head($seo, $pageTitle); ?>
</head>
<body>
<div data-comp="app" class="app-shell">
<?php include __DIR__ . '/includes/loading-screen.php'; ?>
    <a class="skip-link" href="#contenido">Saltar al contenido principal</a>
<?php include __DIR__ . '/includes/header.php'; ?>
    <main id="contenido" class="site-main" tabindex="-1">
<?php
if ($isLegal) {
    require __DIR__ . '/views/pages/legal.php';
} else {
    require $staticRoutes[$route];
}
?>
    </main>
<?php include __DIR__ . '/includes/footer.php'; ?>
</div>
<noscript>
    <div style="padding:1.25rem;text-align:center;background:#081f5c;color:#fff;">
        Para disfrutar de todas las funciones de esta página, activa JavaScript en tu navegador.
    </div>
</noscript>
<script src="<?= e(asset('/assets/js/app.js')) ?>" defer></script>
</body>
</html>
