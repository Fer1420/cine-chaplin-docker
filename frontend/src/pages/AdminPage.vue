<template>
  <q-page class="admin-page flex flex-center">
    <div class="overlay"></div>

    <q-card class="admin-card q-pa-xl">
      <!-- TÍTULO -->
      <q-card-section class="text-center">
        <div class="text-h4 text-bold text-white q-mb-xs">Panel de Administración</div>
        <div class="text-subtitle2 text-grey-5">Gestioná las películas en cartelera 🎬</div>
      </q-card-section>

      <!-- FORMULARIO AGREGAR PELÍCULA -->
      <q-form @submit.prevent="agregarPelicula" class="q-mt-md">
        <q-card-section>
          <q-input
            filled
            dense
            v-model="titulo"
            label="Título"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
            class="q-mb-md"
          >
            <template #prepend><q-icon name="movie" color="grey-4" /></template>
          </q-input>

          <q-input
            filled
            dense
            v-model="genero"
            label="Género"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
            class="q-mb-md"
          >
            <template #prepend><q-icon name="category" color="grey-4" /></template>
          </q-input>

          <q-input
            filled
            dense
            type="number"
            v-model="anio"
            label="Año"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
            class="q-mb-md"
          >
            <template #prepend><q-icon name="event" color="grey-4" /></template>
          </q-input>

          <q-input
            filled
            dense
            type="number"
            v-model="duracion"
            label="Duración (min)"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
            class="q-mb-md"
          >
            <template #prepend><q-icon name="timer" color="grey-4" /></template>
          </q-input>

          <q-input
            filled
            dense
            type="number"
            v-model="calificacion"
            label="Calificación"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
            class="q-mb-md"
          >
            <template #prepend><q-icon name="star" color="grey-4" /></template>
          </q-input>

          <div class="q-mb-md">
            <label class="text-white">Imagen de la película</label>
            <input type="file" accept="image/*" @change="onFileChange" class="text-white" />
          </div>

          <q-select
            filled
            multiple
            v-model="dias"
            :options="diasSemana"
            label="Días disponibles"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
            class="q-mb-md"
          />

          <q-select
            filled
            multiple
            v-model="horarios"
            :options="listaHorarios"
            label="Horarios disponibles"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
            class="q-mb-md"
          />
        </q-card-section>

        <q-card-actions align="center" class="q-pb-lg">
          <q-btn
            label="Agregar película"
            color="white"
            text-color="black"
            type="submit"
            class="q-px-xl q-py-sm text-weight-bold shadow-3 boton"
            rounded
          />
        </q-card-actions>
      </q-form>

      <!-- LISTADO -->
      <q-separator color="grey-9" spaced />
      <div class="text-h6 text-white text-center q-mt-md">Películas cargadas</div>

      <div class="lista-peliculas q-mt-lg">
        <q-card v-for="p in peliculas" :key="p.id" class="pelicula-item q-pa-md q-mb-md">
          <div class="row no-wrap items-center justify-between">
            <div class="row items-center no-wrap">
              <img :src="getImageUrl(p.imagen)" class="miniatura" />
              <div class="q-ml-md text-white">
                <div class="text-bold">{{ p.titulo }}</div>
                <div class="text-grey-5 text-caption">{{ p.genero }} — {{ p.anio }}</div>
              </div>
            </div>

            <div class="row">
              <!-- BOTÓN EDITAR -->
              <q-btn icon="edit" color="primary" flat round @click="abrirEditar(p)" />
              <!-- BOTÓN ELIMINAR -->
              <q-btn icon="delete" color="negative" flat round @click="eliminarPelicula(p.id)" />
            </div>
          </div>
        </q-card>
      </div>
    </q-card>

    <!-- MODAL EDITAR -->
    <q-dialog v-model="modalEditar">
      <q-card class="q-pa-lg" style="width: 500px; max-width: 90vw">
        <q-card-section class="text-h6 text-bold"> Editar Película </q-card-section>

        <q-card-section>
          <q-input v-model="editData.titulo" filled label="Título" class="q-mb-md" />
          <q-input v-model="editData.genero" filled label="Género" class="q-mb-md" />
          <q-input v-model="editData.anio" type="number" filled label="Año" class="q-mb-md" />
          <q-input
            v-model="editData.duracion"
            type="number"
            filled
            label="Duración"
            class="q-mb-md"
          />
          <q-input
            v-model="editData.calificacion"
            type="number"
            filled
            label="Calificación"
            class="q-mb-md"
          />

          <div class="q-mb-md">
            <label>Nueva imagen (opcional)</label>
            <input type="file" accept="image/*" @change="onEditImageChange" />
          </div>

          <q-select
            filled
            multiple
            v-model="editData.dias"
            :options="diasSemana"
            label="Días disponibles"
            class="q-mb-md"
          />

          <q-select
            filled
            multiple
            v-model="editData.horarios"
            :options="listaHorarios"
            label="Horarios disponibles"
            class="q-mb-md"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" v-close-popup />
          <q-btn flat label="Guardar cambios" color="primary" @click.stop="guardarEdicion" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

// FORM NUEVA PELÍCULA
const titulo = ref('')
const genero = ref('')
const anio = ref('')
const duracion = ref('')
const calificacion = ref('')
const dias = ref([])
const horarios = ref([])
const archivoImagen = ref(null)

// BASES
const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
const listaHorarios = ['14:00', '16:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00']

// LISTA
const peliculas = ref([])

const cargarPeliculas = async () => {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/peliculas`)
  peliculas.value = await res.json()
}

onMounted(cargarPeliculas)

const onFileChange = (e) => {
  archivoImagen.value = e.target.files[0]
}

const getImageUrl = (fileName) => `${import.meta.env.VITE_API_URL}/uploads/${fileName}`

// AGREGAR
const agregarPelicula = async () => {
  if (!archivoImagen.value) {
    $q.notify({ type: 'negative', message: 'Selecciona una imagen' })
    return
  }

  const fd = new FormData()
  fd.append('titulo', titulo.value)
  fd.append('genero', genero.value)
  fd.append('anio', anio.value)
  fd.append('duracion', duracion.value)
  fd.append('calificacion', calificacion.value)
  fd.append('dias', JSON.stringify(dias.value))
  fd.append('horarios', JSON.stringify(horarios.value))
  fd.append('imagen', archivoImagen.value)

  const res = await fetch(`${import.meta.env.VITE_API_URL}/peliculas`, { method: 'POST', body: fd })
  const data = await res.json()

  if (data.success) {
    $q.notify({ type: 'positive', message: 'Película agregada' })
    // RESET CORRECTO
    titulo.value = ''
    genero.value = ''
    anio.value = null
    duracion.value = null
    calificacion.value = null
    dias.value = []
    horarios.value = []
    archivoImagen.value = null

    cargarPeliculas()
  }
}

// ELIMINAR
const eliminarPelicula = async (id) => {
  await fetch(`${import.meta.env.VITE_API_URL}/peliculas/${id}`, { method: 'DELETE' })
  $q.notify({ type: 'positive', message: 'Película eliminada' })
  cargarPeliculas()
}

// EDITAR
const modalEditar = ref(false)
const editData = ref({})
const editImageFile = ref(null)

const abrirEditar = (pelicula) => {
  editData.value = {
    id: pelicula.id,
    titulo: pelicula.titulo,
    genero: pelicula.genero,
    anio: pelicula.anio,
    duracion: pelicula.duracion,
    calificacion: pelicula.calificacion,
    dias: Array.isArray(pelicula.dias) ? pelicula.dias : [],
    horarios: Array.isArray(pelicula.horarios) ? pelicula.horarios : [],
    imagenActual: pelicula.imagen, // 💾 Para mantener imagen anterior
  }

  editImageFile.value = null
  modalEditar.value = true
}

const onEditImageChange = (e) => {
  editImageFile.value = e.target.files[0]
}

// GUARDAR EDICIÓN — COMPLETAMENTE CORRECTO
const guardarEdicion = async () => {
  const fd = new FormData()
  fd.append('titulo', editData.value.titulo)
  fd.append('genero', editData.value.genero)
  fd.append('anio', Number(editData.value.anio))
  fd.append('duracion', Number(editData.value.duracion))
  fd.append('calificacion', Number(editData.value.calificacion))
  fd.append('dias', JSON.stringify(editData.value.dias))
  fd.append('horarios', JSON.stringify(editData.value.horarios))

  // Si NO cambia imagen, no se manda nada (backend mantiene la anterior)
  if (editImageFile.value) {
    fd.append('imagen', editImageFile.value)
  } else {
    fd.append('imagenActual', editData.value.imagenActual)
  }

  const res = await fetch(`${import.meta.env.VITE_API_URL}/peliculas/${editData.value.id}`, {
    method: 'PUT',
    body: fd,
    headers: {}, // 🔥 Necesario para evitar errores de boundary
  })

  const data = await res.json()

  if (data.success) {
    $q.notify({ type: 'positive', message: 'Película actualizada' })
    modalEditar.value = false
    cargarPeliculas()
  }
}
</script>

<style scoped>
.admin-page {
  position: relative;
  height: 100vh;
  background: linear-gradient(135deg, #000000 0%, #1a1a1a 40%, #333333 100%);
  overflow-y: auto;
}
.overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top, rgba(255, 255, 255, 0.08), transparent 70%);
  opacity: 0.15;
}
.admin-card {
  width: 700px;
  max-width: 95vw;
  backdrop-filter: blur(12px);
  background: rgba(30, 30, 30, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  box-shadow: 0 0 30px rgba(255, 255, 255, 0.08);
  animation: fadeIn 0.7s ease-out;
}
.boton {
  transition: all 0.3s ease;
}
.boton:hover {
  background: linear-gradient(90deg, #ffffff, #c0c0c0);
  color: #000;
}
.lista-peliculas {
  max-height: 400px;
  overflow-y: auto;
}
.pelicula-item {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.miniatura {
  width: 60px;
  height: 90px;
  object-fit: cover;
  border-radius: 6px;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
