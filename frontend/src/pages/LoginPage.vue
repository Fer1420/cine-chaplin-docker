<template>
  <q-page class="login flex flex-center">
    <div class="overlay"></div>

    <q-card class="login-card q-pa-lg">
      <q-card-section class="text-center">
        <div class="text-h4 text-bold text-white q-mb-xs">Iniciar Sesión</div>
        <div class="text-subtitle2 text-grey-5">
          Accedé a tu cuenta para disfrutar Cine Chaplin 🎥
        </div>
      </q-card-section>

      <q-form @submit.prevent="login" class="q-mt-md">
        <q-card-section>
          <q-input
            v-model="email"
            label="Correo electrónico"
            filled
            dense
            type="email"
            autocomplete="username"
            class="q-mb-md"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
          >
            <template #prepend>
              <q-icon name="email" color="grey-4" />
            </template>
          </q-input>

          <q-input
            v-model="password"
            label="Contraseña"
            type="password"
            filled
            dense
            autocomplete="current-password"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
          >
            <template #prepend>
              <q-icon name="lock" color="grey-4" />
            </template>
          </q-input>
          <!-- Checkbox modo admin visible -->
          <div class="q-mt-md">
            <q-checkbox v-model="isAdmin" label="Iniciar como admin (solo pruebas)" color="white" />
          </div>
        </q-card-section>

        <q-card-actions align="center" class="q-pb-lg">
          <q-btn
            label="Entrar"
            color="white"
            text-color="black"
            type="submit"
            class="q-px-xl q-py-sm text-weight-bold shadow-3 boton"
            rounded
          />
        </q-card-actions>

        <div class="text-center text-grey-5 text-caption">
          ¿No tenés cuenta?
          <q-btn
            flat
            dense
            label="Registrate aquí"
            color="white"
            class="q-ml-xs"
            @click="router.push('/registro')"
          />
        </div>

        <q-card-section v-if="errorMessage" class="q-mt-sm">
          <div class="text-negative text-center">{{ errorMessage }}</div>
        </q-card-section>
      </q-form>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const router = useRouter()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isAdmin = ref(false) // checkbox para modo admin

const login = async () => {
  errorMessage.value = ''

  if (!email.value || !password.value) {
    $q.notify({
      type: 'negative',
      message: 'Completa todos los campos',
      position: 'top',
      timeout: 3000,
      actions: [{ icon: 'close', color: 'white' }],
    })
    return
  }

  try {
    const res = await fetch('http://localhost:3001/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value }),
    })

    const data = await res.json()
    console.log('Respuesta del servidor:', data)

    if (data.success) {
      localStorage.setItem('user', email.value)

      // Si está el checkbox activado, asigna admin
      if (isAdmin.value) {
        localStorage.setItem('rol', 'admin')
      } else {
        localStorage.setItem('rol', data.rol || 'user')
      }

      window.dispatchEvent(new Event('storage'))

      $q.notify({
        type: 'positive',
        message: `Bienvenido ${data.nombre}`,
        position: 'top',
        timeout: 2500,
        actions: [{ icon: 'close', color: 'white' }],
      })

      setTimeout(() => {
        if (isAdmin.value || data.rol === 'admin') {
          router.push('/admin')
        } else {
          router.push('/')
        }
      }, 1000)

      email.value = ''
      password.value = ''
      isAdmin.value = false
    } else {
      errorMessage.value = data.message || 'Credenciales incorrectas'
      $q.notify({
        type: 'negative',
        message: errorMessage.value,
        position: 'top',
        timeout: 3000,
        actions: [{ icon: 'close', color: 'white' }],
      })
    }
  } catch (err) {
    console.error('Error en login:', err)
    errorMessage.value = 'No se pudo conectar con el servidor'
    $q.notify({
      type: 'negative',
      message: errorMessage.value,
      position: 'top',
      timeout: 3000,
      actions: [{ icon: 'close', color: 'white' }],
    })
  }
}
</script>

<style scoped>
.login {
  position: relative;
  height: 100vh;
  background: linear-gradient(135deg, #000000 0%, #1a1a1a 40%, #333333 100%);
  overflow: hidden;
}

.overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top, rgba(255, 255, 255, 0.08), transparent 70%);
  opacity: 0.15;
}

.login-card {
  width: 400px;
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
