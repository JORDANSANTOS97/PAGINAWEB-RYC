<?php
$metrics = ryc_data('metrics');
$entities = ryc_data('entities');
$pillars = [
    [
        'id' => 'somos',
        'title' => 'Somos',
        'text' => 'Una empresa comprometida con la conectividad de Cúcuta, Norte de Santander y sus alrededores. Ofrecemos internet confiable, veloz y accesible para comunidades urbanas y rurales, con una infraestructura robusta y un servicio al cliente cercano.',
    ],
    [
        'id' => 'mision',
        'title' => 'Misión',
        'text' => 'Conectar hogares y empresas a través de un internet de calidad, brindando una atención cálida y personalizada. Creemos que detrás de cada conexión hay personas, y por eso creamos experiencias digitales confiables que mejoran la vida de nuestra comunidad.',
    ],
    [
        'id' => 'vision',
        'title' => 'Visión',
        'text' => 'Convertirnos en el aliado digital preferido en Norte de Santander, impulsando su transformación con soluciones tecnológicas innovadoras y accesibles que acerquen el futuro digital a cada hogar y empresa.',
    ],
];
?>
<app-nosotros data-comp="nosotros">
<section id="nosotros" class="section nosotros">
  <div class="container">
    <div class="nosotros__intro">
      <div class="nosotros__copy">
        <?php section_heading('Nosotros', 'Conectamos a Cúcuta y Norte de Santander con tecnología confiable.'); ?>
        <p class="nosotros__lead">
          <strong>R&amp;C Redes y Comunicaciones (RYC SAS)</strong> es un operador de
          telecomunicaciones con sede en Cúcuta. Llevamos fibra óptica, infraestructura de red,
          software a la medida y servicios tecnológicos a hogares y empresas de la región.
        </p>
        <p class="nosotros__text">
          Combinamos cobertura local, soporte técnico 24/7 y un portafolio de seis líneas de
          servicio para acompañar a nuestros clientes en cada etapa de su conectividad.
        </p>
      </div>

      <dl class="nosotros__metrics" aria-label="Cifras de R&amp;C Redes y Comunicaciones">
        <?php foreach ($metrics as $metric): ?>
        <div class="metric">
          <dt class="metric__label"><?= e($metric['label']) ?></dt>
          <dd class="metric__value"><?= e($metric['value']) ?></dd>
        </div>
        <?php endforeach; ?>
      </dl>
    </div>

    <div class="nosotros__pillars">
      <?php foreach ($pillars as $pillar): ?>
      <article class="pillar">
        <h3><?= e($pillar['title']) ?></h3>
        <p><?= e($pillar['text']) ?></p>
      </article>
      <?php endforeach; ?>
    </div>

    <div class="entities">
      <div class="entities__intro">
        <span class="badge">
          <?= icon('shield', 14) ?>
          Entidades oficiales
        </span>
        <h3>Canales oficiales de denuncia</h3>
        <p>
          Si detectas contenido que vulnere los derechos de niñas, niños y adolescentes en la red,
          denuncia ante estas entidades oficiales. Estos enlaces son canales de denuncia y no
          representan alianzas comerciales.
        </p>
      </div>

      <ul class="entities__list">
        <?php foreach ($entities as $entity): ?>
        <li>
          <a class="entity" href="<?= e($entity['url']) ?>" target="_blank" rel="noopener noreferrer" aria-label="<?= e($entity['name']) ?> — sitio oficial (abre en una pestaña nueva)">
            <img src="<?= e(asset($entity['logo'])) ?>" alt="<?= e('Logo de ' . $entity['name']) ?>" width="120" height="40" loading="lazy" decoding="async" />
            <span><?= e($entity['name']) ?></span>
          </a>
        </li>
        <?php endforeach; ?>
      </ul>
    </div>
  </div>
</section>
</app-nosotros>
