<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-xl shadow-3" style="width: 400px; max-width: 90vw;">
      <q-card-section>
        <h2 class="text-center text-h5">Login</h2>
      </q-card-section>

      <q-form @submit.prevent="onSubmit" class="q-gutter-md">

        <!-- Email -->
        <q-input
          v-model="correo"
          label="Email"
          type="email"
          outlined
          dense
          required
          placeholder="Ingrese su email"
        />

        <!-- Contraseña -->
        <q-input
          v-model="contrasena"
          label="Contraseña"
          type="password"
          outlined
          dense
          required
          placeholder="Ingrese su contraseña"
        />

        <!-- Botón -->
        <div class="flex flex-center q-mt-lg">
          <q-btn
            type="submit"
            label="Enviar"
            color="primary"
            unelevated
            class="full-width"
          />
        </div>
      </q-form>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const correo = ref('')
const contrasena = ref('')

const onSubmit = () => {
  console.log('Login enviado:', correo.value, contrasena.value)
  // Aquí conectas tu API o validación
}
</script>
