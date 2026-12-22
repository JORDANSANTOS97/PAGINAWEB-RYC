<app-hero data-comp="hero">
<section class="hero" aria-labelledby="hero-title">
  <img class="hero__bg" src="<?= e(asset('/assets/img/fondo-hero.webp')) ?>" alt="" width="1344" height="756" fetchpriority="high" decoding="async" />
  <div class="hero__overlay" aria-hidden="true"></div>

  <div class="container hero__inner">
    <div class="hero__content">
      <span class="badge hero__badge">Redes y Comunicaciones</span>

      <h1 id="hero-title" class="hero__title">
        Conectamos tu mundo.
        <span class="hero__title-accent">Impulsamos tu empresa.</span>
      </h1>

      <h2 class="hero__lead">
        Internet por fibra óptica y soluciones tecnológicas en Cúcuta y Norte de Santander.
      </h2>

      <p class="hero__text">
        Internet para hogares y empresas, infraestructura de telecomunicaciones, desarrollo de
        software y servicios profesionales de tecnología.
      </p>

      <div class="hero__actions">
        <a class="btn btn--primary" href="<?= e(url('/') . '#soluciones') ?>">
          Conoce las soluciones
          <?= icon('arrow-right', 18) ?>
        </a>
      </div>
    </div>
  </div>
</section>
</app-hero>
