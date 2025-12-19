<template>
  <q-page class="bg-black flex flex-center">
    <q-card class="q-pa-md" style="max-width: 850px; width: 100%">
      <h2 class="text-center q-mb-md">Reservar Película</h2>

      <!-- Stepper -->
      <q-stepper v-model="step" flat animated color="primary">

        <!-- Paso 1: Película -->
        <q-step name="pelicula" title="Seleccionar película" icon="movie" :done="!!pelicula">
          <div class="row justify-center q-gutter-sm q-mt-md">
            <q-btn
              v-for="(funciones, nombre) in peliculas"
              :key="nombre"
              :label="nombre"
              :color="pelicula === nombre ? 'primary' : 'grey-7'"
              @click="seleccionarPelicula(nombre)"
            />
          </div>
          <q-stepper-navigation class="row justify-between items-center q-mt-md">
            <div></div>
            <q-btn color="primary" label="Siguiente" :disable="!pelicula" @click="goNext" />
          </q-stepper-navigation>
        </q-step>

        <!-- Paso 2: Fecha -->
        <q-step name="fecha" title="Seleccionar fecha" icon="event" :done="!!fecha">
          <q-input outlined dense v-model="fecha" label="Fecha" readonly>
            <template v-slot:append>
              <q-icon name="event" class="cursor-pointer" @click="datePopup = true" />
            </template>
            <q-popup-proxy v-model="datePopup" transition-show="scale" transition-hide="scale">
              <q-date v-model="fecha" mask="YYYY-MM-DD" :options="fechaOpciones" />
            </q-popup-proxy>
          </q-input>
          <q-stepper-navigation class="row justify-between items-center q-mt-md">
            <q-btn flat label="Atrás" @click="goPrev" />
            <q-btn color="primary" label="Siguiente" :disable="!fecha" @click="goNext" />
          </q-stepper-navigation>
        </q-step>

        <!-- Paso 3: Hora -->
        <q-step name="hora" title="Seleccionar hora" icon="schedule" :done="!!hora">
          <div v-if="horariosDisponibles.length > 0" class="row justify-center q-gutter-sm q-mt-md">
            <q-btn
              v-for="h in horariosDisponibles"
              :key="h"
              :label="h"
              :color="hora === h ? 'primary' : 'grey-7'"
              @click="hora = h"
            />
          </div>
          <div v-else class="text-center text-grey q-mt-md">
            No hay funciones disponibles en esta fecha.
          </div>
          <q-stepper-navigation class="row justify-between items-center q-mt-md">
            <q-btn flat label="Atrás" @click="goPrev" />
            <q-btn color="primary" label="Siguiente" :disable="!hora" @click="goNext" />
          </q-stepper-navigation>
        </q-step>

        <!-- Paso 4: Asientos -->
        <q-step name="asientos" title="Seleccionar asientos" icon="event_seat" :done="asientosSeleccionados.size > 0">
          <div class="asientos-grid q-mb-md">
            <q-btn
              v-for="butaca in asientos"
              :key="butaca.id"
              :label="butaca.id"
              :color="asientosSeleccionados.has(butaca.id) ? 'red' : 'primary'"
              :outline="!asientosSeleccionados.has(butaca.id)"
              :disable="butaca.bloqueada"
              size="sm"
              @click="toggleButaca(butaca.id)"
            />
          </div>
          <q-stepper-navigation class="row justify-between items-center q-mt-md">
            <q-btn flat label="Atrás" @click="goPrev" />
            <q-btn color="primary" label="Siguiente" :disable="asientosSeleccionados.size === 0" @click="goNext" />
          </q-stepper-navigation>
        </q-step>

        <!-- Paso 5: Pago -->
        <q-step name="pago" title="Confirmar y pagar" icon="payment">
          <div class="text-center q-mb-md">
            <p><strong>Película:</strong> {{ pelicula }}</p>
            <p><strong>Fecha:</strong> {{ fecha }}</p>
            <p><strong>Hora:</strong> {{ hora }}</p>
            <p><strong>Asientos:</strong> {{ Array.from(asientosSeleccionados).join(', ') }}</p>
          </div>
          <q-btn color="secondary" label="Confirmar Reserva" class="full-width" @click="confirmarReserva" />
          <q-stepper-navigation class="row justify-between items-center q-mt-md">
            <q-btn flat label="Atrás" @click="goPrev" />
          </q-stepper-navigation>
        </q-step>

      </q-stepper>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'
import { io } from 'socket.io-client'

const route = useRoute()
const step = ref('pelicula')
const pelicula = ref('')
const fecha = ref('')
const hora = ref('')
const datePopup = ref(false)
const horariosDisponibles = ref([])
const asientosSeleccionados = reactive(new Set())
const socket = io()

// Datos prestablecidos: películas -> fechas -> horarios
const peliculas = {
  "Oppenheimer": {
    "2025-09-16": ["10:00", "14:00", "18:00"],
    "2025-09-17": ["12:00", "16:00"]
  },
  "Spiderman Across the Spider-Verse": {
    "2025-09-16": ["15:00", "19:00"],
    "2025-09-18": ["13:00", "17:00", "21:00"]
  },
  "Barbie": {
    "2025-09-16": ["15:00", "19:00"],
    "2025-09-18": ["13:00", "17:00", "21:00"]
  },
  "Trescientos": {
    "2025-09-16": ["15:00", "19:00"],
    "2025-09-18": ["13:00", "17:00", "21:00"]
  }
}

// Si viene desde la página principal con query
if (route.query.pelicula && peliculas[route.query.pelicula]) {
  pelicula.value = route.query.pelicula
}

// Validar fechas disponibles
const fechaOpciones = (date) => {
  if (!pelicula.value) return false
  const normalizada = date.replace(/\//g, "-")
  return !!peliculas[pelicula.value][normalizada]
}

// Actualizar horarios cuando cambia fecha
watch(fecha, (nuevaFecha) => {
  if (nuevaFecha && pelicula.value && peliculas[pelicula.value][nuevaFecha]) {
    horariosDisponibles.value = peliculas[pelicula.value][nuevaFecha]
  } else {
    horariosDisponibles.value = []
    hora.value = ""
  }
})

// Crear asientos 13x15
const filas = 13
const columnas = 15
const asientos = reactive(
  Array.from({ length: filas }, (_, filaIndex) =>
    Array.from({ length: columnas }, (_, colIndex) => ({
      id: `${String.fromCharCode(65 + filaIndex)}${colIndex + 1}`,
      bloqueada: false
    }))
  ).flat()
)

function seleccionarPelicula(nombre) {
  pelicula.value = nombre
  fecha.value = ''
  hora.value = ''
  horariosDisponibles.value = []
}

function toggleButaca(id) {
  const butaca = asientos.find(b => b.id === id)
  if (!butaca || butaca.bloqueada) return
  if (asientosSeleccionados.has(id)) {
    asientosSeleccionados.delete(id)
  } else {
    asientosSeleccionados.add(id)
    socket.emit('butaca-reservada', id)
  }
}

socket.on('bloquear-butaca', id => {
  const butaca = asientos.find(b => b.id === id)
  if (butaca) {
    butaca.bloqueada = true
    asientosSeleccionados.delete(id)
  }
})

function confirmarReserva() {
  if (!pelicula.value || !fecha.value || !hora.value || asientosSeleccionados.size === 0) {
    return window.alert('Completa todos los pasos antes de confirmar.')
  }
  window.alert('Reserva confirmada. ¡Gracias!')
}

function goNext() {
  const steps = ["pelicula", "fecha", "hora", "asientos", "pago"]
  const idx = steps.indexOf(step.value)
  if (idx < steps.length - 1) step.value = steps[idx + 1]
}

function goPrev() {
  const steps = ["pelicula", "fecha", "hora", "asientos", "pago"]
  const idx = steps.indexOf(step.value)
  if (idx > 0) step.value = steps[idx - 1]
}
</script>

<style scoped>
.asientos-grid {
  display: grid;
  grid-template-columns: repeat(15, 1fr);
  gap: 4px;
  max-height: 500px;
  overflow-y: auto;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background-color: #f9f9f9;
}
.asientos-grid .q-btn {
  width: 100%;
  height: 35px;
  min-width: 0;
}
</style>
