<?php
$softwarePlans = [
    [
        'number' => '01',
        'name' => 'Plan Esencial',
        'price' => 'Desde $4.000.000 COP',
        'features' => [
            'Levantamiento del flujo operativo, base de datos normalizada y arquitectura modular',
            '1 módulo operativo principal a la medida del cuello de botella más urgente',
            'Usuarios, roles y permisos para proteger la información',
            'Panel web responsive (computador y celular) y reportes esenciales exportables',
            'Pruebas, puesta en marcha, capacitación práctica y 30 días de acompañamiento',
            'Documentación técnica completa',
        ],
    ],
    [
        'number' => '02',
        'name' => 'Plan Profesional',
        'price' => 'Desde $8.000.000 COP',
        'features' => [
            'Conecta toda la operación de tu empresa',
            'Todo lo del Plan Esencial',
            'Control financiero: cartera, vencimientos, abonos, costos o liquidaciones',
            'Automatizaciones de notificaciones por WhatsApp o correo',
            'Tablero gerencial en tiempo real y bitácora de auditoría',
            'Capacitación por roles y 60 días de acompañamiento',
        ],
    ],
    [
        'number' => '03',
        'name' => 'Plan Empresarial',
        'price' => 'Desde $15.000.000 COP',
        'features' => [
            'Un ecosistema a medida con automatización e inteligencia artificial 24/7',
            'Todo lo del Plan Profesional',
            'Arquitectura multisede o multiempresa con alta disponibilidad',
            'Integraciones vía API: contabilidad, facturación electrónica, pasarelas de pago, GPS o CRM',
            'Asistentes virtuales 24/7 por WhatsApp',
            'Portales dedicados para clientes corporativos, pacientes o conductores',
            'Documentación técnica completa, capacitación extendida y 90 días de acompañamiento',
        ],
    ],
];

$vpsPlans = [
    [
        'id' => 'esencial',
        'name' => 'VPS Esencial',
        'discount' => 'Primera compra (-10%)',
        'price' => '$1.080.000 COP',
        'period' => '/año',
        'specs' => ['2 vCPU', '8 GB de RAM', '100 GB NVMe', '8 TB de ancho de banda'],
        'mode' => 'Compartido (4 a 6 clientes)',
        'features' => [
            'SSL, copias de seguridad automáticas, monitoreo y soporte',
            'Mantenimiento técnico mientras el VPS esté activo y pagado',
            'Subdominio gratis de enlineate mientras el VPS esté activo y pagado',
        ],
        'terms' => [
            'Renovación: $1.200.000 COP / año o $2.160.000 COP / 2 años',
            'Primera compra a 2 años: $1.944.000 COP (-10%)',
        ],
    ],
    [
        'id' => 'profesional',
        'name' => 'VPS Profesional',
        'discount' => 'Primera compra (-25%)',
        'price' => '$1.350.000 COP',
        'period' => '/año',
        'specs' => ['4 vCPU', '16 GB de RAM', '200 GB NVMe', '16 TB de ancho de banda'],
        'mode' => 'Compartido (3 a 5 clientes)',
        'features' => [
            'SSL, copias de seguridad automáticas, monitoreo y soporte',
            'Mantenimiento técnico mientras el VPS esté activo y pagado',
            'Subdominio gratis de enlineate mientras el VPS esté activo y pagado',
        ],
        'terms' => [
            'Renovación: $1.800.000 COP / año o $3.240.000 COP / 2 años',
            'Primera compra a 2 años: $2.430.000 COP (-25%)',
        ],
    ],
    [
        'id' => 'empresarial',
        'name' => 'VPS Empresarial',
        'discount' => 'Primera compra (-50%)',
        'price' => '$2.250.000 COP',
        'period' => '/año',
        'specs' => ['8 vCPU', '32 GB de RAM', '400 GB NVMe', '32 TB de ancho de banda'],
        'mode' => 'Dedicado (1 cliente exclusivo)',
        'features' => [
            'SSL, copias de seguridad automáticas, monitoreo y soporte',
            'Mantenimiento técnico mientras el VPS esté activo y pagado',
            'Dominio propio gratis por 1 año (anual o bienal) mientras el VPS esté activo y pagado',
        ],
        'terms' => [
            'Renovación: $4.500.000 COP / año o $8.100.000 COP / 2 años',
            'Primera compra a 2 años: $4.050.000 COP (-50%)',
        ],
    ],
];

$enlineateFeatures = [
    'Arquitectura escalable',
    'Diseño centrado en servicios',
    'Stack tecnológico moderno',
    'Seguridad de nivel empresarial',
];

$processSteps = [
    [
        'number' => '01',
        'title' => 'Solicitud',
        'text' => 'Envías el formulario con el nombre de tu empresa y lo que necesitas. Te contactamos en las próximas 24 a 48 horas.',
    ],
    [
        'number' => '02',
        'title' => 'Diagnóstico',
        'text' => 'Una sesión de 20 minutos con el arquitecto de software. Revisamos el problema, cómo se trabaja hoy, qué herramientas se usan y qué se puede resolver con software.',
    ],
    [
        'number' => '03',
        'title' => 'Propuesta',
        'text' => 'Recibes el alcance, el plan que corresponde y el monto final, ajustado a lo validado en el diagnóstico.',
    ],
    [
        'number' => '04',
        'title' => 'Inicio',
        'text' => 'El proyecto empieza con el alcance firmado y el pago inicial confirmado.',
    ],
];

$cotizarUrl = 'https://enlineate.com/cotizar-software';
?>
<app-software data-comp="software">
<?php page_hero('Desarrollo de software', 'Ponte en línea con Enlineate', 'Hacemos software a medida para tu negocio: webs, plataformas, automatizaciones e infraestructura. Analizamos tu problema, lo transformamos en una solución robusta y escalable, y la mantenemos para que crezca contigo.'); ?>

<section class="section software-start">
  <div class="container">
    <div class="start-panel">
      <div class="start-panel__copy">
        <span class="badge badge--glass">Primer paso</span>
        <h2>Empieza con un diagnóstico de 20 minutos</h2>
        <p>
          Cada proyecto arranca desde un plan. El alcance y el precio final se definen en un
          diagnóstico de 20 minutos con el arquitecto de software, para no cobrar funciones que
          no necesitas.
        </p>
        <a class="btn btn--primary btn--lg start-panel__cta" href="<?= e($cotizarUrl) ?>" target="_blank" rel="noopener noreferrer">
          <?= icon('external', 18) ?>
          Agendar diagnóstico de 20 min
        </a>
      </div>

      <ol class="start-panel__facts">
        <li>
          <span class="start-panel__num" aria-hidden="true">01</span>
          <div>
            <strong>20 minutos con el arquitecto</strong>
            <span>Una conversación directa sobre tu operación y tus objetivos.</span>
          </div>
        </li>
        <li>
          <span class="start-panel__num" aria-hidden="true">02</span>
          <div>
            <strong>Revisión de tu operación</strong>
            <span>Analizamos el problema, cómo se trabaja hoy y qué herramientas se usan.</span>
          </div>
        </li>
        <li>
          <span class="start-panel__num" aria-hidden="true">03</span>
          <div>
            <strong>Propuesta a medida</strong>
            <span>Recibes el plan, el alcance y el monto final ajustados a lo validado.</span>
          </div>
        </li>
      </ol>
    </div>
  </div>
</section>

<section class="section section--offwhite enlineate">
  <div class="container">
    <?php section_heading('Quiénes somos', 'Acerca de Enlineate', 'Tecnología pensada para que tu empresa opere mejor: software, automatización e infraestructura en un mismo equipo.'); ?>

    <div class="enlineate__cards">
      <article class="card card--ecosystem">
        <span class="badge">Ecosistema</span>
        <h3>Ecosistema de Servicios Avanzados</h3>
        <p>
          Enlineate es una plataforma empresarial full-stack diseñada para la entrega integral de
          servicios tecnológicos. Construida con arquitectura de microservicios escalable,
          proporciona soluciones modernas para gestionar y vender servicios tecnológicos
          avanzados.
        </p>
        <ul class="enlineate__features">
          <?php foreach ($enlineateFeatures as $feature): ?>
          <li>
            <?= icon('check', 16) ?>
            <span><?= e($feature) ?></span>
          </li>
          <?php endforeach; ?>
        </ul>
      </article>

      <article class="card">
        <span class="badge">Trayectoria</span>
        <h3>Nuestro Camino</h3>
        <p>
          Transformamos ideas en soluciones digitales robustas. Cada proyecto es un paso hacia la
          innovación empresarial.
        </p>
      </article>

      <article class="card">
        <span class="badge">Compromiso</span>
        <h3>Nuestro Compromiso</h3>
        <p>
          Calidad empresarial en cada línea de código. Seguridad, rendimiento y escalabilidad como
          pilares de cada entrega.
        </p>
      </article>
    </div>
  </div>
</section>

<section class="section software-plans">
  <div class="container">
    <?php section_heading('Planes de software', 'Planes y precios', 'Todos los precios son «a partir de», en COP, con pago único por cuotas. El monto final se ajusta al alcance validado en el diagnóstico.'); ?>

    <div class="plans-grid">
      <?php foreach ($softwarePlans as $plan): ?>
      <article class="plan-card">
        <div class="plan-card__head">
          <span class="plan-card__index" aria-hidden="true"><?= e($plan['number']) ?></span>
          <h3 class="plan-card__title"><?= e($plan['name']) ?></h3>
          <p class="plan-card__price"><?= e($plan['price']) ?></p>
        </div>

        <ul class="plan-card__features">
          <?php foreach ($plan['features'] as $feature): ?>
          <li>
            <?= icon('check', 16) ?>
            <span><?= e($feature) ?></span>
          </li>
          <?php endforeach; ?>
        </ul>

        <a class="btn btn--outline btn--sm plan-card__cta" href="<?= e($cotizarUrl) ?>" target="_blank" rel="noopener noreferrer">
          Agendar diagnóstico
          <?= icon('external', 15) ?>
        </a>
      </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section section--tint vps">
  <div class="container">
    <?php section_heading('Hosting administrado', 'Hosting VPS administrado para tu software', 'Primero se contrata el software a medida; después el VPS aloja tu software en producción con infraestructura administrada y continuidad operativa.'); ?>

    <ol class="vps-flow" aria-label="Cómo funciona el hosting VPS">
      <li>
        <span class="vps-flow__step" aria-hidden="true">1</span>
        <div>
          <strong>Contrata tu software a medida</strong>
          <span>Elegimos el plan de desarrollo según el diagnóstico de tu operación.</span>
        </div>
      </li>
      <li class="vps-flow__arrow" aria-hidden="true">
        <?= icon('arrow-right', 20) ?>
      </li>
      <li>
        <span class="vps-flow__step" aria-hidden="true">2</span>
        <div>
          <strong>Aloja tu software en un VPS administrado</strong>
          <span>Tu aplicación queda en producción con infraestructura administrada y soporte.</span>
        </div>
      </li>
    </ol>

    <div class="vps-grid">
      <?php foreach ($vpsPlans as $vps): ?>
      <article class="vps-card">
        <header class="vps-card__head">
          <span class="badge"><?= e($vps['discount']) ?></span>
          <h3 class="vps-card__name"><?= e($vps['name']) ?></h3>
          <p class="vps-card__price">
            <span class="vps-card__amount"><?= e($vps['price']) ?></span>
            <span class="vps-card__period"><?= e($vps['period']) ?></span>
          </p>
        </header>

        <ul class="vps-card__specs" aria-label="<?= e('Recursos de ' . $vps['name']) ?>">
          <?php foreach ($vps['specs'] as $spec): ?>
          <li><?= e($spec) ?></li>
          <?php endforeach; ?>
        </ul>

        <p class="vps-card__mode">
          <span class="vps-card__mode-label">Modalidad</span>
          <strong><?= e($vps['mode']) ?></strong>
        </p>

        <ul class="vps-card__features">
          <?php foreach ($vps['features'] as $feature): ?>
          <li>
            <?= icon('check', 16) ?>
            <span><?= e($feature) ?></span>
          </li>
          <?php endforeach; ?>
        </ul>

        <ul class="vps-card__terms">
          <?php foreach ($vps['terms'] as $term): ?>
          <li><?= e($term) ?></li>
          <?php endforeach; ?>
        </ul>

        <a class="btn btn--primary vps-card__cta" href="<?= e($cotizarUrl) ?>" target="_blank" rel="noopener noreferrer">
          Cotizar software primero
          <?= icon('external', 16) ?>
        </a>
      </article>
      <?php endforeach; ?>
    </div>

    <div class="vps-notes">
      <p>
        <strong>Requisito:</strong> primero se contrata un paquete de software personalizado. El VPS
        aloja ese software en producción.
      </p>
      <p>
        <strong>Mantenimiento técnico:</strong> se activa cuando el software está pagado al 100% y
        todos sus tickets están terminados. Si el VPS vence, el mantenimiento se pausa hasta
        renovar.
      </p>
    </div>
  </div>
</section>

<section class="section process">
  <div class="container">
    <?php section_heading('Cómo trabajamos', 'Nuestro proceso', 'Un recorrido claro desde la primera solicitud hasta el inicio del proyecto.'); ?>

    <ol class="process-steps">
      <?php foreach ($processSteps as $step): ?>
      <li class="process-step">
        <span class="process-step__number" aria-hidden="true"><?= e($step['number']) ?></span>
        <h3><?= e($step['title']) ?></h3>
        <p><?= e($step['text']) ?></p>
      </li>
      <?php endforeach; ?>
    </ol>
  </div>
</section>

<section class="section section--navy software-cta">
  <div class="container">
    <?php section_heading('Hablemos de tu proyecto', '¿Listo para transformar tu negocio?', 'Cuéntanos qué necesitas resolver y te orientamos con el plan de software y el hosting VPS que mejor se ajuste a tu operación.', 'center', 'dark'); ?>
    <a class="btn btn--secondary btn--lg" href="<?= e($cotizarUrl) ?>" target="_blank" rel="noopener noreferrer">
      <?= icon('external', 18) ?>
      Cotizar software a la medida
    </a>
  </div>
</section>
</app-software>
