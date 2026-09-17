<?php include "config.php"; ?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta content="width=device-width, initial-scale=1.0" name="viewport">
  <title>Servicios Profesionales | R&amp;C Redes y Comunicaciones</title>
  <link href="assets/img/logo1.png" rel="icon">
  <link href="https://fonts.googleapis.com/css?family=Open+Sans:300,300i,400,400i,600,600i,700,700i|Nunito:300,300i,400,400i,600,600i,700,700i|Poppins:300,300i,400,400i,500,500i,600,600i,700,700i" rel="stylesheet">
  <link href="assets/vendor/aos/aos.css" rel="stylesheet">
  <link href="assets/vendor/bootstrap/css/bootstrap.min.css" rel="stylesheet">
  <link href="assets/vendor/bootstrap-icons/bootstrap-icons.css" rel="stylesheet">
  <link href="assets/vendor/glightbox/css/glightbox.min.css" rel="stylesheet">
  <link href="assets/vendor/remixicon/remixicon.css" rel="stylesheet">
  <link href="assets/vendor/swiper/swiper-bundle.min.css" rel="stylesheet">
  <link href="assets/css/style.css" rel="stylesheet">
  <style>
    :root {
      --blue-deep: #0a1628;
      --blue-mid: #0d2461;
      --blue-brand: #1a3fcc;
      --blue-bright: #2563eb;
      --accent: #00d4ff;
      --gray-light: #f0f4ff;
      --text-muted: #94a3b8;
    }
    .srv-hero {
      background: linear-gradient(135deg, var(--blue-deep) 0%, var(--blue-mid) 50%, #1a3fcc 100%);
      position: relative;
      overflow: hidden;
      padding: 90px 60px 80px;
      text-align: center;
    }
    .srv-hero::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image:
        radial-gradient(circle at 20% 50%, rgba(0,212,255,.08) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(37,99,235,.15) 0%, transparent 40%);
    }
    .hero-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(0,212,255,.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,212,255,.04) 1px, transparent 1px);
      background-size: 60px 60px;
      animation: gridMove 20s linear infinite;
    }
    @keyframes gridMove {
      0%   { background-position: 0 0; }
      100% { background-position: 60px 60px; }
    }
    .srv-hero-content { position: relative; z-index: 2; max-width: 760px; margin: 0 auto; }
    .hero-tag {
      display: inline-block;
      border: 1px solid var(--accent);
      color: var(--accent);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 3px;
      text-transform: uppercase;
      padding: 6px 18px;
      border-radius: 30px;
      margin-bottom: 24px;
    }
    .srv-hero h1 { font-size: clamp(38px, 5vw, 62px); font-weight: 700; color: white; line-height: 1.1; }
    .srv-hero h1 span { color: var(--accent); }
    .srv-hero p { font-size: 17px; color: rgba(255,255,255,.7); margin-top: 18px; font-weight: 300; }
    .stats-bar { background: white; display: flex; justify-content: center; box-shadow: 0 4px 24px rgba(26,63,204,.1); }
    .stat-item { flex: 0 0 auto; padding: 26px 48px; text-align: center; border-right: 1px solid #e2e8f0; }
    .stat-item:last-child { border-right: none; }
    .stat-num { font-size: 32px; font-weight: 700; color: var(--blue-brand); line-height: 1; }
    .stat-label { font-size: 12px; letter-spacing: 1px; text-transform: uppercase; color: var(--text-muted); margin-top: 4px; }
    .services-section { padding: 80px 60px; max-width: 1300px; margin: 0 auto; }
    .section-header { text-align: center; margin-bottom: 60px; }
    .section-header h2 { font-size: 38px; font-weight: 700; color: var(--blue-deep); }
    .section-header h2 span { color: var(--blue-brand); }
    .section-header p { color: #64748b; margin-top: 12px; font-size: 16px; max-width: 560px; margin-left: auto; margin-right: auto; }
    .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
    .service-card { background: white; border-radius: 16px; padding: 40px 32px; position: relative; overflow: hidden; box-shadow: 0 2px 20px rgba(26,63,204,.06); transition: transform .3s ease, box-shadow .3s ease; }
    .service-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, var(--blue-brand), var(--accent)); transform: scaleX(0); transform-origin: left; transition: transform .35s ease; }
    .service-card:hover { transform: translateY(-6px); box-shadow: 0 16px 48px rgba(26,63,204,.14); }
    .service-card:hover::before { transform: scaleX(1); }
    .card-number { position: absolute; top: 28px; right: 28px; font-size: 48px; font-weight: 700; color: var(--blue-brand); opacity: .07; line-height: 1; }
    .icon-wrap { width: 60px; height: 60px; background: linear-gradient(135deg, var(--blue-brand), var(--blue-bright)); border-radius: 14px; display: flex; align-items: center; justify-content: center; margin-bottom: 24px; box-shadow: 0 6px 20px rgba(26,63,204,.25); }
    .icon-wrap svg { width: 28px; height: 28px; fill: white; }
    .service-card h3 { font-size: 20px; font-weight: 700; color: var(--blue-deep); margin-bottom: 12px; line-height: 1.2; }
    .service-card p { font-size: 14.5px; color: #64748b; line-height: 1.7; }
    .card-tag { display: inline-block; margin-top: 20px; background: var(--gray-light); color: var(--blue-brand); font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 5px 14px; border-radius: 20px; }
    .cta-banner { background: linear-gradient(135deg, var(--blue-mid), var(--blue-brand)); margin: 0 60px 80px; border-radius: 20px; padding: 60px 80px; display: flex; align-items: center; justify-content: space-between; gap: 40px; position: relative; overflow: hidden; }
    .cta-text h2 { font-size: 32px; font-weight: 700; color: white; }
    .cta-text p { color: rgba(255,255,255,.7); margin-top: 8px; font-size: 16px; }
    .cta-btn { flex-shrink: 0; background: var(--accent); color: var(--blue-deep) !important; font-size: 16px; font-weight: 700; padding: 16px 40px; border-radius: 8px; text-decoration: none; text-transform: uppercase; white-space: nowrap; }
    @media (max-width: 900px) {
      .services-grid { grid-template-columns: repeat(2, 1fr); }
      .srv-hero { padding: 60px 24px; }
      .services-section { padding: 60px 24px; }
      .cta-banner { margin: 0 24px 60px; padding: 40px 32px; flex-direction: column; text-align: center; }
    }
    @media (max-width: 600px) {
      .services-grid { grid-template-columns: 1fr; }
      .stats-bar { flex-wrap: wrap; }
      .stat-item { flex: 1 1 50%; }
    }
  </style>
</head>
<body>

<?php include('header.php'); ?>

<main id="main">

<section class="srv-hero">
  <div class="hero-grid"></div>
  <div class="srv-hero-content">
    <div class="hero-tag">Cat&aacute;logo Profesional</div>
    <h1>Nuestros <span>Servicios</span><br>Especializados</h1>
    <p>Soluciones integrales en telecomunicaciones e infraestructura de redes para Norte de Santander y toda Colombia.</p>
  </div>
</section>

<div class="stats-bar">
  <div class="stat-item"><div class="stat-num">6+</div><div class="stat-label">L&iacute;neas de Servicio</div></div>
  <div class="stat-item"><div class="stat-num">100%</div><div class="stat-label">Fibra &Oacute;ptica</div></div>
  <div class="stat-item"><div class="stat-num">24/7</div><div class="stat-label">Soporte T&eacute;cnico</div></div>
  <div class="stat-item"><div class="stat-num">Norte</div><div class="stat-label">de Santander</div></div>
</div>

<section class="services-section">
  <div class="section-header">
    <h2>Cat&aacute;logo de <span>Servicios</span></h2>
    <p>Ofrecemos soluciones t&eacute;cnicas de alta calidad con personal certificado y equipos de &uacute;ltima generaci&oacute;n.</p>
  </div>
  <div class="services-grid">

    <div class="service-card">
      <div class="card-number">01</div>
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 12h4M18 12h4M12 2v4M12 18v4" stroke="white" stroke-width="1.5" stroke-linecap="round" fill="none"/>
          <circle cx="12" cy="12" r="3" fill="white"/>
          <circle cx="12" cy="12" r="7" stroke="white" stroke-width="1.5" fill="none"/>
        </svg>
      </div>
      <h3>Tendido de Fibra &Oacute;ptica</h3>
      <p>Instalaci&oacute;n profesional de redes de fibra &oacute;ptica para empresas, operadores y conjuntos residenciales. Garantizamos la m&aacute;s alta velocidad y estabilidad de se&ntilde;al.</p>
      <span class="card-tag">Infraestructura</span>
    </div>

    <div class="service-card">
      <div class="card-number">02</div>
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="white" stroke-width="1.8" fill="none"/>
        </svg>
      </div>
      <h3>Mantenimientos y Correctivos en Redes de Fibra &Oacute;ptica</h3>
      <p>Diagn&oacute;stico, reparaci&oacute;n y mantenimiento preventivo de infraestructuras de fibra &oacute;ptica existentes. Minimizamos tiempos de inactividad con respuesta r&aacute;pida.</p>
      <span class="card-tag">Mantenimiento</span>
    </div>

    <div class="service-card">
      <div class="card-number">03</div>
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="14" rx="2" stroke="white" stroke-width="1.8" fill="none"/>
          <path d="M8 21h8M12 17v4M7 7h10M7 10h6M7 13h4" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
      <h3>Planos y Gesti&oacute;n de Permisos de Poster&iacute;a</h3>
      <p>Elaboraci&oacute;n de planos t&eacute;cnicos y gesti&oacute;n integral de permisos ante entidades reguladoras para el uso de postes y ductos en despliegue de redes.</p>
      <span class="card-tag">Permisos &amp; Documentaci&oacute;n</span>
    </div>

    <div class="service-card">
      <div class="card-number">04</div>
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 12H19M12 5v14" stroke="white" stroke-width="2" stroke-linecap="round"/>
          <rect x="3" y="3" width="5" height="5" rx="1" stroke="white" stroke-width="1.5" fill="none"/>
          <rect x="16" y="3" width="5" height="5" rx="1" stroke="white" stroke-width="1.5" fill="none"/>
          <rect x="3" y="16" width="5" height="5" rx="1" stroke="white" stroke-width="1.5" fill="none"/>
          <rect x="16" y="16" width="5" height="5" rx="1" stroke="white" stroke-width="1.5" fill="none"/>
        </svg>
      </div>
      <h3>Cableado Estructurado</h3>
      <p>Dise&ntilde;o e implementaci&oacute;n de sistemas de cableado estructurado categor&iacute;as 5e, 6 y 6A para oficinas, industrias y centros de datos, bajo est&aacute;ndares TIA/EIA.</p>
      <span class="card-tag">Redes LAN</span>
    </div>

    <div class="service-card">
      <div class="card-number">05</div>
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="10" r="4" stroke="white" stroke-width="1.8" fill="none"/>
          <circle cx="12" cy="10" r="1.5" fill="white"/>
          <path d="M12 14v7M9 21h6M6.3 6.3A7 7 0 0 0 5 10M17.7 6.3A7 7 0 0 1 19 10" stroke="white" stroke-width="1.5" stroke-linecap="round" fill="none"/>
        </svg>
      </div>
      <h3>Sistemas de Videovigilancia CCTV</h3>
      <p>Instalaci&oacute;n y configuraci&oacute;n de sistemas de videovigilancia IP y anal&oacute;gica de alta definici&oacute;n. Monitoreo remoto, grabaci&oacute;n en la nube y soporte t&eacute;cnico especializado.</p>
      <span class="card-tag">Seguridad Electr&oacute;nica</span>
    </div>

    <div class="service-card">
      <div class="card-number">06</div>
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="6" width="20" height="12" rx="2" stroke="white" stroke-width="1.8" fill="none"/>
          <path d="M6 10h2M6 13h2M10 10h8M10 13h5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="19" cy="13" r="1" fill="white"/>
        </svg>
      </div>
      <h3>Configuraci&oacute;n de Equipos de Telecomunicaciones</h3>
      <p>Configuraci&oacute;n y puesta en marcha de routers, switches, OLTs, ONUs, servidores y equipos de transmisi&oacute;n. Optimizaci&oacute;n de redes para m&aacute;ximo rendimiento.</p>
      <span class="card-tag">Networking</span>
    </div>

  </div>
</section>

<div class="cta-banner">
  <div class="cta-text">
    <h2>&iquest;Listo para conectarte al futuro?</h2>
    <p>Cont&aacute;ctanos hoy y recibe una cotizaci&oacute;n sin costo para tu proyecto.</p>
  </div>
  <a href="index.php#contact" class="cta-btn">Solicitar Cotizaci&oacute;n &rarr;</a>
</div>

</main>

<?php include('footer.php'); ?>

<script src="assets/vendor/aos/aos.js"></script>
<script src="assets/vendor/bootstrap/js/bootstrap.bundle.min.js"></script>
<script src="assets/vendor/glightbox/js/glightbox.min.js"></script>
<script src="assets/vendor/isotope-layout/isotope.pkgd.min.js"></script>
<script src="assets/vendor/swiper/swiper-bundle.min.js"></script>
<script src="assets/vendor/purecounter/purecounter_vanilla.js"></script>
<script src="assets/js/main.js"></script>

</body>
</html>
