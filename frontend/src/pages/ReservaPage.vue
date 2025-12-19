<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const pelicula = route.query.pelicula || 'No seleccionada'

const fecha = ref('')
const hora = ref('')
const abrirFecha = ref(false)
const abrirHora = ref(false)

const asientos = ref([1, 2, 3, 4, 5, 6, 7, 8])
const seleccionados = ref([])
const mensaje = ref('')

const toggleAsiento = (asiento) => {
  if (seleccionados.value.includes(asiento)) {
    seleccionados.value = seleccionados.value.filter(a => a !== asiento)
  } else {
    seleccionados.value.push(asiento)
  }
}

const onConfirmar = () => {
  if (!fecha.value || !hora.value || seleccionados.value.length === 0) {
    mensaje.value = 'Por favor seleccione fecha, hora y al menos un asiento.'
    return
  }
  mensaje.value = `✅ Reserva confirmada para "${pelicula}": ${fecha.value} - ${hora.value}, Asientos: ${seleccionados.value.join(', ')}`
}
</script>

<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-lg shadow-3" style="width: 500px; max-width: 95vw;">
      <q-card-section>
        <h2 class="text-center q-mb-md">🎟️ Reserva tu Entrada</h2>
        <h4 class="text-center text-primary">Película: {{ pelicula }}</h4>
      </q-card-section>

      <q-form @submit.prevent="onConfirmar" class="q-gutter-md">
        <!-- resto de tu formulario -->
      </q-form>
    </q-card>
  </q-page>
</template>
