<template>
  <q-page class="contacto bg-black">

    <div class="contact-container row q-gutter-md justify-center">

      <!-- Bloque 1: Contacto -->
      <q-card class="contact-card q-pa-md shadow-2 rounded-borders">
        <q-card-section>
          <h1>Contacto</h1>
          <h3>Podés comunicarte con nosotros a través de:</h3>
          <ul>
            <li>📧 Email: daniel@cinechaplin.com</li>
            <li>📞 Teléfono: +598 91 418 117</li>
            <li>📍 Dirección: Dr Herrera 639, Melo, Cerro Largo</li>
          </ul>
        </q-card-section>
      </q-card>

      <!-- Bloque 2: Redes sociales -->
      <q-card class="contact-card q-pa-md shadow-2 rounded-borders">
        <q-card-section>
          <h1>Redes Sociales</h1>
          <h3>Seguinos en nuestras plataformas:</h3>
          <ul>
            <li>📘 Facebook: <a href="https://facebook.com/chaplincinemelo" target="_blank">Cine Chaplin</a></li>
            <li>📸 Instagram: <a href="https://instagram.com/chaplincinemelo" target="_blank">@cinechaplin</a></li>

          </ul>
        </q-card-section>
      </q-card>

      <!-- Bloque 3: Google Maps -->
      <q-card class="contact-card q-pa-md shadow-2 rounded-borders">
        <q-card-section>
          <h1>Ubicación</h1>
          <h3>Estamos aquí:</h3>
          <div class="map-container q-mt-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3369.860142520575!2d-54.17274822392302!3d-32.369297173836685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95092a2aeef75953%3A0x37d3b20eb842b42c!2sDr.%20Luis%20Alberto%20de%20Herrera%20639%2C%2037000%20Melo%2C%20Departamento%20de%20Cerro%20Largo!5e0!3m2!1ses-419!2suy!4v1757033018397!5m2!1ses-419!2suy"

              width="100%" height="220" style="border:0;" allowfullscreen="" loading="lazy"
            ></iframe>
          </div>
        </q-card-section>
      </q-card>

    </div>

  </q-page>
</template>

<script setup>
// No se necesita lógica todavía
</script>

<style scoped>
/* Fondo de la página y contenedor principal */
.contacto {
  background-color: rgb(231, 223, 223);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 280px;
}

/* Contenedor de los 3 bloques */
.contact-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  width: 100%;
}

/* Cada bloque puede crecer y adaptarse al espacio disponible */
.contact-card {
  flex: 1 1 300px; /* crece hasta ocupar espacio */
  max-width: 350px;
  min-width: 250px;
}

/* Títulos más proporcionados */
h1 {
  text-align: center;
  font-size: 1.5rem;
  margin-bottom: 8px;
}

h3 {
  text-align: center;
  font-size: 1.1rem;
  margin-bottom: 12px;
}

/* Listas más compactas */
ul {
  font-size: 0.95rem;
  padding-left: 20px;
  line-height: 1.5;
}

/* Mapa con bordes redondeados */
.map-container iframe {
  border-radius: 6px;
}
</style>
