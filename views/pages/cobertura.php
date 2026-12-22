<?php
$places = ryc_data('coverage_places');
$mapUrl = ryc_data('coverage_map_url');
$whatsappUrl = wa_link('Hola, quiero saber si hay cobertura de R&C en mi dirección: ');
?>
<app-cobertura data-comp="cobertura">
<?php page_hero('Cobertura', 'Cobertura en Cúcuta y Norte de Santander', 'Internet por fibra óptica y conexión inalámbrica en Cúcuta, su área metropolitana y municipios y corregimientos de Norte de Santander. Consulta las zonas donde tenemos presencia y confirma la disponibilidad en tu dirección.'); ?>

<section class="section cobertura">
  <div class="container cobertura__grid">
    <div class="cobertura__info">
      <span class="badge">Zonas de servicio</span>
      <h2>Municipios y sectores donde llegamos</h2>
      <p class="cobertura__lead">
        Esta es nuestra zona de influencia. La disponibilidad del servicio depende de la
        dirección exacta y de la tecnología que llegue al sector: fibra óptica o conexión
        inalámbrica.
      </p>

      <ul class="places" aria-label="Municipios y sectores con cobertura">
        <?php foreach ($places as $place): ?>
        <li class="place">
          <?= icon('map-pin', 18) ?>
          <span><?= e($place['name']) ?></span>
        </li>
        <?php endforeach; ?>
      </ul>

      <div class="cobertura__cta">
        <p>
          <strong>¿No ves tu sector en la lista?</strong>
          Escríbenos por WhatsApp con tu dirección y te confirmamos si hay cobertura y cuál es la
          mejor alternativa para tu hogar o empresa.
        </p>
        <a class="btn btn--primary" href="<?= e($whatsappUrl) ?>" target="_blank" rel="noopener noreferrer">
          <?= icon('whatsapp', 18) ?>
          Consultar mi dirección
        </a>
      </div>
    </div>

    <div class="cobertura__map-card">
      <div class="cobertura__map-head">
        <div>
          <p class="cobertura__map-title">Mapa de cobertura</p>
          <p class="cobertura__map-sub">Cúcuta y Norte de Santander</p>
        </div>
        <span class="cobertura__map-badge">
          <?= icon('wifi', 16) ?>
          Fibra + Inalámbrico
        </span>
      </div>
      <div class="cobertura__map">
        <iframe src="<?= e($mapUrl) ?>" title="Mapa de cobertura de R&amp;C Redes y Comunicaciones en Cúcuta y Norte de Santander" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
    </div>
  </div>

  <div class="container">
    <div class="how">
      <div class="how__copy">
        <h2>¿Cómo llevamos el internet hasta tu hogar?</h2>
        <p>
          Combinamos fibra óptica en sectores urbanos y poblados con enlaces inalámbricos punto a
          multipunto para llegar a zonas rurales y de difícil acceso.
        </p>
        <a class="btn btn--outline" href="<?= e(url('/como-llegamos-a-tu-hogar')) ?>">
          Conoce cómo llegamos a tu hogar
          <?= icon('arrow-right', 18) ?>
        </a>
      </div>
      <div class="how__cards">
        <article class="how__card">
          <span class="how__icon" aria-hidden="true">
            <?= icon('wifi', 22) ?>
          </span>
          <h3>Fibra óptica</h3>
          <p>
            Red desplegada en sectores urbanos y relativamente poblados, con planes simétricos de
            200, 500 y 1000 Mbps.
          </p>
        </article>
        <article class="how__card">
          <span class="how__icon" aria-hidden="true">
            <?= icon('router', 22) ?>
          </span>
          <h3>Conexión inalámbrica</h3>
          <p>
            Enlaces punto a multipunto desde nodos estratégicos para cubrir zonas urbanas y
            rurales.
          </p>
        </article>
      </div>
    </div>
  </div>
</section>
</app-cobertura>
