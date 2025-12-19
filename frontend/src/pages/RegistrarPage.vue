<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-xl shadow-3" style="width: 450px; max-width: 90vw;">
      <q-card-section>
        <h2 class="text-center text-h5">Registro</h2>
      </q-card-section>

      <q-form @submit.prevent="onSubmit" class="q-gutter-md" ref="formRef">

        <!-- Email -->
        <q-input
          v-model="correo"
          label="Email"
          type="email"
          outlined
          dense
          :rules="[val => !!val || 'Campo requerido', val => /.+@.+\..+/.test(val) || 'Email inválido']"
          required
        />

        <!-- Contraseña -->
        <q-input
          v-model="contrasena"
          label="Contraseña"
          type="password"
          outlined
          dense
          :rules="[val => !!val || 'Campo requerido', val => val.length >= 6 || 'Mínimo 6 caracteres']"
          required
        />

        <!-- Verificar contraseña -->
        <q-input
          v-model="contrasena2"
          label="Verificar contraseña"
          type="password"
          outlined
          dense
          :rules="[val => val === contrasena || 'Las contraseñas no coinciden']"
          required
        />

        <!-- Fecha de nacimiento -->
        <q-input
          v-model="fechaNacimiento"
          label="Fecha de nacimiento"
          outlined
          dense
          readonly
          required
          :rules="[val => !!val || 'Campo requerido']"
        >
          <template v-slot:append>
            <q-icon name="event" class="cursor-pointer" @click="mostrarCalendario = true" />
          </template>
        </q-input>

        <q-dialog v-model="mostrarCalendario">
          <q-card>
            <q-date v-model="fechaNacimiento" mask="YYYY-MM-DD" />
            <q-card-actions align="right">
              <q-btn flat label="Cerrar" color="primary" v-close-popup />
            </q-card-actions>
          </q-card>
        </q-dialog>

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

        <!-- Mensaje de error -->
        <div v-if="mensaje" class="text-negative text-center q-mt-md">
          {{ mensaje }}
        </div>

      </q-form>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const correo = ref('')
const contrasena = ref('')
const contrasena2 = ref('')
const fechaNacimiento = ref('')
const mostrarCalendario = ref(false)
const mensaje = ref('')
const formRef = ref(null)

const onSubmit = () => {
  formRef.value.validate().then(valid => {
    if (valid) {
      console.log('Registro exitoso:', correo.value, contrasena.value, fechaNacimiento.value)
      mensaje.value = ''
      // Aquí llamas a tu API o lógica de backend
    } else {
      mensaje.value = 'Por favor corrige los errores del formulario.'
    }
  })
}
</script>
