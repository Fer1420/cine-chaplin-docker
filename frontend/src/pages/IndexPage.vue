<template>
  <q-page class="index-page">
    <div class="video-section">
      <video autoplay muted loop playsinline class="video-fondo">
        <source src="/images/trailer.mp4" type="video/mp4" />
      </video>
      <div class="overlay"></div>

      <div class="contenido">
        <div class="info-izquierda">
          <h1 class="titulo">Cine Chaplin</h1>
          <p class="descripcion">
            Viví la magia del cine con nosotros. Estrenos, clásicos y experiencias inolvidables.
          </p>
        </div>

        <q-card class="formulario q-pa-lg">
          <q-form @submit.prevent="comprar" class="form-vertical">
            <q-select
              v-model="peliculaSeleccionada"
              :options="peliculas.map((p) => p.titulo)"
              label="Cartelera"
              outlined
              dense
              class="q-mt-md"
            />
            <q-select
              v-model="diaSeleccionado"
              :options="diasDisponibles"
              label="Día"
              outlined
              dense
              class="q-mt-md"
            />
            <q-select
              v-model="horaSeleccionada"
              :options="horariosDisponibles"
              label="Horario"
              outlined
              dense
              class="q-mt-md"
            />
            <q-input
              v-model.number="cantidad"
              type="number"
              label="Cantidad de entradas"
              outlined
              dense
              class="q-mt-md"
              :min="1"
            />
            <div class="total q-mt-md"><strong>Total: </strong> ${{ total }}</div>

            <div class="col-auto q-ml-sm">
              <q-btn round dense flat icon="remove" @click="restarEntrada" />
              <q-btn round dense flat icon="add" @click="sumarEntrada" />
            </div>

            <q-btn
              :label="usuarioLogeado ? 'COMPRAR' : 'INICIA SESIÓN PARA COMPRAR'"
              class="boton-comprar q-mt-lg"
              type="submit"
              unelevated
              no-caps
              :disable="!usuarioLogeado"
            />
          </q-form>
        </q-card>
      </div>
    </div>

    <div class="tarjetas-peliculas">
      <div class="tarjeta-vertical" v-for="pelicula in peliculas" :key="pelicula.id">
        <img :src="getImageUrl(pelicula.imagen)" :alt="pelicula.titulo" />
        <div class="info-tarjeta">
          <h3>{{ pelicula.titulo }}</h3>
          <p><strong>Género:</strong> {{ pelicula.genero }}</p>
          <p><strong>Año:</strong> {{ pelicula.anio }}</p>
          <p><strong>Duración:</strong> {{ pelicula.duracion }} min</p>
          <p><strong>Calificación:</strong> ⭐ {{ pelicula.calificacion }}</p>
        </div>
      </div>
    </div>

    <q-drawer v-model="drawerOpen" side="left" overlay :show-if-above="false">
      <q-list>
        <q-item clickable v-close-popup><q-item-section>Inicio</q-item-section></q-item>
        <q-item clickable v-close-popup><q-item-section>Cartelera</q-item-section></q-item>
        <q-item clickable v-close-popup><q-item-section>Contacto</q-item-section></q-item>
      </q-list>
    </q-drawer>

    <q-btn icon="menu" flat dense round class="menu-btn" @click="drawerOpen = !drawerOpen" />
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const router = useRouter()
const $q = useQuasar()

// 👉 FUNCIÓN PARA OBTENER URL DE IMAGEN DEL BACKEND
const getImageUrl = (fileName) => {
  return `${import.meta.env.VITE_API_URL}/uploads/${fileName}`
}

// Datos de la selección
const peliculaSeleccionada = ref(null)
const diaSeleccionado = ref(null)
const horaSeleccionada = ref('')
const cantidad = ref(1)
const drawerOpen = ref(false)
const usuarioLogeado = ref(false)

const peliculas = ref([])
const horariosPeliculas = ref([])

// Precio por entrada en pesos uruguayos
const PRECIO_ENTRADA = 400

// Cargar películas desde backend
const cargarPeliculas = async () => {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/peliculas`)
    const data = await res.json()
    peliculas.value = data
    horariosPeliculas.value = data.map((p) => ({
      titulo: p.titulo,
      dias: p.dias,
      horarios: p.horarios,
    }))
  } catch (error) {
    console.error('Error cargando películas:', error)
  }
}
// Computed: días disponibles según película seleccionada
const diasDisponibles = computed(() => {
  if (!peliculaSeleccionada.value) return []
  const peli = horariosPeliculas.value.find((p) => p.titulo === peliculaSeleccionada.value)
  return peli ? peli.dias : []
})

// Computed: horarios disponibles según película y día
const horariosDisponibles = computed(() => {
  if (!peliculaSeleccionada.value || !diaSeleccionado.value) return []
  const peli = horariosPeliculas.value.find((p) => p.titulo === peliculaSeleccionada.value)
  return peli ? peli.horarios : []
})

// Computed: total de la compra
const total = computed(() => cantidad.value * PRECIO_ENTRADA)

// Sumar/restar entradas
function sumarEntrada() {
  cantidad.value++
}
function restarEntrada() {
  if (cantidad.value > 1) cantidad.value--
}

// Compra con Mercado Pago
async function comprar() {
  if (!usuarioLogeado.value) {
    $q.notify({
      type: 'negative',
      message: 'Debes iniciar sesión para comprar.',
    })
    router.push('/login')
    return
  }

  if (!peliculaSeleccionada.value || !diaSeleccionado.value || !horaSeleccionada.value) {
    $q.notify({
      type: 'negative',
      message: 'Completá todos los campos antes de comprar.',
    })
    return
  }

  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/pagos/crear-preferencia`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        titulo: peliculaSeleccionada.value,
        cantidad: cantidad.value,
        precio: PRECIO_ENTRADA,
      }),
    })
    const data = await res.json()
    if (data.init_point) {
      // Redirige al checkout de Mercado Pago
      window.location.href = data.init_point
    } else {
      $q.notify({ type: 'negative', message: 'Error creando la preferencia de pago.' })
    }
  } catch (err) {
    console.error('Error en compra:', err)
    $q.notify({ type: 'negative', message: 'No se pudo conectar con el servidor.' })
  }
}

onMounted(() => {
  const usuario = localStorage.getItem('usuario')
  usuarioLogeado.value = !!usuario
  cargarPeliculas()
  window.addEventListener('peliculas-actualizadas', cargarPeliculas)
})
</script>

<style scoped>
/* Todo tu CSS existente queda igual */
.index-page {
  width: 100%;
  min-height: 100vh;
  color: white;
  background-color: #000;
  overflow-x: hidden;
}
.video-section {
  position: relative;
  width: 100%;
  height: 700px;
  overflow: hidden;
}
.video-fondo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1;
}
.contenido {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60px 8%;
  flex-wrap: wrap;
}
.info-izquierda {
  max-width: 40%;
  margin-bottom: 40px;
}
.titulo {
  font-size: 3rem;
  font-weight: 700;
  text-shadow: 0 0 12px #000000;
}
.descripcion {
  font-size: 1.2rem;
  color: #e0e0e0;
}
.formulario {
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(12px);
  color: #000;
  border-radius: 18px;
  width: 400px;
  max-width: 90%;
}
.form-vertical {
  display: flex;
  flex-direction: column;
}
.total {
  font-size: 1.2rem;
  font-weight: bold;
  text-align: center;
  margin-top: 10px;
}
.boton-comprar {
  width: 100%;
  font-size: 1.1rem;
  padding: 10px 0;
  border-radius: 10px;
  font-weight: 600;
  background: linear-gradient(90deg, #ff4da6, #00d4ff);
  color: white;
}
.tarjetas-peliculas {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 0 8%;
  background-color: #000;
  padding: 40px 20px;
}
.tarjeta-vertical {
  background: rgba(36, 35, 35, 0.9);
  text-align: center;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease;
}
.tarjeta-vertical img {
  width: 100%;
  height: 350px;
  object-fit: cover;
}
.tarjeta-vertical:hover {
  transform: scale(1.05);
}
.menu-btn {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 999;
}
.text-negative {
  color: #d32f2f;
  font-weight: 500;
}
@media (max-width: 1200px) {
  .tarjetas-peliculas {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 800px) {
  .tarjetas-peliculas {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 900px) {
  .contenido {
    flex-direction: column;
    justify-content: center;
    text-align: center;
  }
  .info-izquierda {
    max-width: 90%;
    margin-bottom: 20px;
  }
  .formulario {
    width: 100%;
    margin-bottom: 40px;
  }
}
</style>
