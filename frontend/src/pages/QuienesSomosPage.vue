<template>
  <q-page class="fondo-quienes q-pa-xl">
    <div class="contenido-quienes q-mx-auto">
      <h2 class="titulo-quienes">Quiénes Somos</h2>

      <q-separator class="q-my-md" />

      <p class="descripcion">
        Somos dos socios con espíritu emprendedor, interesados en fomentar el desarrollo cultural en todas sus formas,
        buscando generar entretenimiento con propuestas innovadoras y de calidad.
      </p>

      <div class="socios q-mt-lg">
        <p>
          <strong>Daniel Falero</strong> (<a href="mailto:daniel@chaplincine.com">daniel@chaplincine.com</a>) |
          <strong>Germán Gil</strong> (<a href="mailto:german@chaplincine.com">german@chaplincine.com</a>)
        </p>
      </div>

      <div class="redes q-mt-lg">
        <a href="https://www.facebook.com/chaplincinemelo" target="_blank" rel="noopener">
          <img src="/images/face.png" alt="Facebook" class="icono-red" />
        </a>
        <a href="https://www.instagram.com/chaplincinemelo/" target="_blank" rel="noopener">
          <img src="/images/insta.png" alt="Instagram" class="icono-red" />
        </a>
      </div>

      <div class="direccion q-mt-xl">
        <h6>Dirección postal:</h6>
        <p>
          <strong>Cine Chaplin</strong><br />
          Dr. Herrera 639, Melo, Cerro Largo, Uruguay
        </p>
      </div>

      <div class="mapa-container q-mt-lg">
        <!-- 🗺️ Mapa con el pin exacto en Cine Chaplin -->
        <iframe
          class="mapa"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3535.288272297969!2d-54.17900078546404!3d-32.36468088107349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x950d0a7a2f99b08f%3A0x1ab4cf7e7eec7a89!2sCine%20Chaplin%2C%20Dr.%20Herrera%20639%2C%20Melo%2C%20Cerro%20Largo%2C%20Uruguay!5e0!3m2!1ses-419!2suy!4v1731026100000!5m2!1ses-419!2suy"
          width="100%"
          height="400"
          style="border:0;"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </q-page>
</template>

<script setup></script>

<style scoped>
.fondo-quienes {
  background: linear-gradient(135deg, #000000, #1a1a1a, #2c2c2c);
  color: white;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.contenido-quienes {
  max-width: 800px;
  text-align: center;
}

.titulo-quienes {
  font-size: 2.2rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.descripcion {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #f2f2f2;
}

.socios a {
  color: #e0e0e0;
  text-decoration: none;
}

.socios a:hover {
  color: #ffffff;
  text-decoration: underline;
}

.redes {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.icono-red {
  width: 40px;
  height: 40px;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.icono-red:hover {
  transform: scale(1.1);
  opacity: 0.85;
}

.direccion {
  margin-top: 30px;
}

.mapa-container {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 25px rgba(255, 255, 255, 0.1);
}

.mapa {
  border: none;
  width: 100%;
  height: 400px;
}
</style>
