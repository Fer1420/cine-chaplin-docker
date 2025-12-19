<template>
  <q-page class="q-pa-xl flex flex-center column bg-gradient text-white">

    <!-- TÍTULO PRINCIPAL -->
    <div class="text-center q-mb-xl">
      <h1 class="text-h2 text-bold text-uppercase text-amber-6 glow">
        🎟️ Promoción 2x1
      </h1>
      <p class="text-subtitle1 text-grey-4">
        Válido para <strong>cualquier función de la semana</strong> en Cine Chaplin
      </p>
    </div>

    <!-- TARJETA DE PROMOCIÓN -->
    <q-card class="promo-card q-pa-md text-center">
      <q-img
        src="https://cdn.pixabay.com/photo/2017/08/02/01/01/movie-2563447_1280.jpg"
        ratio="16/9"
        class="rounded-borders"
      >
        <div class="absolute-bottom text-left q-pa-md bg-overlay">
          <div class="text-h4 text-weight-bold text-white">Disfrutá más por menos 🍿</div>
          <div class="text-subtitle2 text-grey-3">
            Entradas 2x1 para todas las funciones
          </div>
        </div>
      </q-img>

      <q-card-section>
        <div class="text-h5 text-bold q-mt-md text-primary">
          Tarjetas válidas para esta promoción:
        </div>

        <ul class="text-left text-grey-4 list-clean q-mt-md">
          <li><strong>BROU</strong> – Crédito, Débito y Recompensa</li>
          <li><strong>VISA</strong> – Crédito y Débito</li>
          <li><strong>MASTERCARD</strong> – Crédito y Débito</li>
          <li><strong>Tarjeta Mi Dinero</strong> – 2x1 exclusivo</li>
        </ul>

        <q-separator dark class="q-my-lg" />

        <!-- LOGOS DE TARJETAS -->
        <div class="row justify-center items-center q-gutter-lg logos-row">
          <q-img
            src="/images/brou.png"
            alt="BROU"
            style="width: 100px"
          />
          <q-img
            src="/images/Visa-Logo.png"
            alt="Visa"
            style="width: 90px"
          />
          <q-img
            src="/images/mastercard.png"
            alt="Mastercard"
            style="width: 90px"
          />
          <q-img
            src="/images/midinero.png"
            alt="Mi Dinero"
            style="width: 110px"
          />
        </div>

        <q-btn
          color="amber-7"
          text-color="black"
          label="Ver Cartelera"
          icon="movie"
          class="q-mt-xl"
          rounded
          to="/"
        />
      </q-card-section>
    </q-card>

    <!-- PIE DE PÁGINA -->
    <div class="text-center q-mt-xl text-grey-5">
      <p class="text-caption">
        Promoción válida toda la semana. Aplican términos y condiciones.  
        Cine Chaplin © 2025
      </p>
    </div>
  </q-page>
</template>

<script setup>
// Página estática
</script>

<style scoped>
.bg-gradient {
  background: linear-gradient(160deg, #0d0d0d 0%, #1a1a1a 60%, #242424 100%);
  min-height: 100vh;
}

.promo-card {
  max-width: 850px;
  width: 100%;
  border-radius: 16px;
  background: #141414;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.promo-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 40px rgba(255, 215, 0, 0.25);
}

.glow {
  text-shadow: 0 0 12px rgba(255, 204, 0, 0.8), 0 0 22px rgba(255, 153, 0, 0.4);
}

.bg-overlay {
  background: linear-gradient(to top, rgba(0, 0, 0, 0.85), transparent);
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
}

.list-clean {
  list-style: none;
  padding: 0;
  margin: 0 auto;
  display: inline-block;
  text-align: left;
  font-size: 1.05rem;
}

.list-clean li {
  margin: 6px 0;
}

.logos-row q-img {
  filter: grayscale(100%) brightness(1.1);
  transition: filter 0.3s ease;
}

.logos-row q-img:hover {
  filter: none;
}
</style>
