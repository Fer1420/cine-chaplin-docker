<template>
  <q-page class="registro flex flex-center">
    <div class="overlay"></div>

    <q-card class="registro-card q-pa-lg">
      <q-card-section class="text-center">
        <div class="text-h4 text-bold text-white q-mb-xs">Registro</div>
        <div class="text-subtitle2 text-grey-5">Crea tu cuenta para disfrutar Cine Chaplin 🎬</div>
      </q-card-section>

      <q-form @submit.prevent="registrar" class="q-mt-md">
        <q-card-section>
          <q-input
            v-model="nombre"
            label="Nombre completo"
            filled
            dense
            :rules="[(val) => !!val || 'Campo obligatorio']"
            class="q-mb-md"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
          >
            <template #prepend>
              <q-icon name="person" color="grey-4" />
            </template>
          </q-input>

          <q-input
            v-model="email"
            label="Correo electrónico"
            type="email"
            filled
            dense
            :rules="[(val) => !!val || 'Campo obligatorio']"
            class="q-mb-md"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
          >
            <template #prepend>
              <q-icon name="email" color="grey-4" />
            </template>
          </q-input>
          <!-- Fecha de nacimiento -->
          <q-input
            v-model="fechaNacimiento"
            label="Fecha de nacimiento"
            type="date"
            filled
            dense
            :rules="[(val) => !!val || 'Campo obligatorio']"
            class="q-mb-md"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
          />

          <!-- Contraseña -->
          <q-input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            label="Contraseña"
            filled
            dense
            class="q-mb-md"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
            :rules="[(val) => !!val || 'Campo obligatorio']"
          >
            <template #prepend>
              <q-icon name="lock" color="grey-4" />
            </template>
            <template #append>
              <q-icon
                :name="showPassword ? 'visibility_off' : 'visibility'"
                @click="showPassword = !showPassword"
                class="cursor-pointer"
              />
            </template>
          </q-input>

          <!-- Confirmar contraseña -->
          <q-input
            v-model="passwordConfirm"
            :type="showPasswordConfirm ? 'text' : 'password'"
            label="Confirmar contraseña"
            filled
            dense
            class="q-mb-md"
            color="white"
            bg-color="grey-9"
            input-class="text-white"
          >
            <template #prepend>
              <q-icon name="lock" color="grey-4" />
            </template>
            <template #append>
              <q-icon
                :name="showPasswordConfirm ? 'visibility_off' : 'visibility'"
                @click="showPasswordConfirm = !showPasswordConfirm"
                class="cursor-pointer"
              />
            </template>
          </q-input>

          <!-- 🔥 reCAPTCHA -->
          <div class="q-mt-md q-mb-md flex flex-center">
            <!-- 🔥 AGREGADO: id para recaptcha -->
            <div id="recaptcha-box" class="g-recaptcha"></div>
          </div>
        </q-card-section>

        <q-card-actions align="center" class="q-pb-lg">
          <q-btn
            label="Registrarse"
            color="white"
            text-color="black"
            type="submit"
            class="q-px-xl q-py-sm text-weight-bold shadow-3 boton"
            rounded
          />
        </q-card-actions>

        <div class="text-center text-grey-5 text-caption">
          ¿Ya tenés cuenta?
          <q-btn
            flat
            dense
            label="Iniciá sesión"
            color="white"
            class="q-ml-xs"
            @click="router.push('/login')"
          />
        </div>
      </q-form>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const router = useRouter()

const sitekey = '6LfooiQsAAAAAPXsiVGICzz_tvXXvY_ufWQ_iv2I'

const nombre = ref('')
const email = ref('')
const fechaNacimiento = ref('')
const password = ref('')
const passwordConfirm = ref('')
const showPassword = ref(false)
const showPasswordConfirm = ref(false)
const recaptchaToken = ref('')

onMounted(() => {
  window.onRecaptchaLoad = () => {
    const el = document.querySelector('#recaptcha-box')
    if (el && window.grecaptcha) {
      window.grecaptcha.render(el, {
        sitekey: sitekey,
        callback: (token) => (recaptchaToken.value = token),
      })
    }
  }
  // cargar script recaptcha dinámicamente
  if (!window.grecaptcha) {
    const script = document.createElement('script')
    script.src = 'https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit'
    script.async = true
    script.defer = true
    document.head.appendChild(script)
  } else {
    window.onRecaptchaLoad()
  }
})

function validarPassword(pw) {
  const minLength = 8
  const mayus = /[A-Z]/
  const minus = /[a-z]/
  const numero = /[0-9]/
  const simbolo = /[!@#$%^&*(),.?":{}|<>]/
  if (pw.length < minLength) return 'Mínimo 8 caracteres'
  if (!mayus.test(pw)) return 'Debe incluir al menos una letra mayúscula'
  if (!minus.test(pw)) return 'Debe incluir al menos una letra minúscula'
  if (!numero.test(pw)) return 'Debe incluir al menos un número'
  if (!simbolo.test(pw)) return 'Debe incluir al menos un símbolo'
  return true
}

function validarEdad(fechaNacimiento) {
  const hoy = new Date()
  const nacimiento = new Date(fechaNacimiento)
  let edad = hoy.getFullYear() - nacimiento.getFullYear()
  const mes = hoy.getMonth() - nacimiento.getMonth()
  const dia = hoy.getDate() - nacimiento.getDate()
  if (mes < 0 || (mes === 0 && dia < 0)) edad--
  return edad >= 13
}

const registrar = async () => {
  if (!recaptchaToken.value) {
    $q.notify({ type: 'negative', message: 'Por favor completa el Captcha', position: 'top' })
    return
  }

  if (
    !nombre.value ||
    !email.value ||
    !fechaNacimiento.value ||
    !password.value ||
    !passwordConfirm.value
  ) {
    $q.notify({ type: 'negative', message: 'Completa todos los campos', position: 'top' })
    return
  }

  if (!validarEdad(fechaNacimiento.value)) {
    $q.notify({ type: 'negative', message: 'Debes tener al menos 13 años', position: 'top' })
    return
  }

  if (password.value !== passwordConfirm.value) {
    $q.notify({ type: 'negative', message: 'Las contraseñas no coinciden', position: 'top' })
    return
  }

  const validacionPw = validarPassword(password.value)
  if (validacionPw !== true) {
    $q.notify({ type: 'negative', message: validacionPw, position: 'top' })
    return
  }

  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: nombre.value,
        email: email.value,
        fechaNacimiento: fechaNacimiento.value,
        password: password.value,
      }),
    })
    const data = await res.json()

    if (data.success) {
      $q.notify({
        type: 'positive',
        message: data.message || 'Registrado correctamente',
        position: 'top',
      })

      nombre.value = ''
      email.value = ''
      fechaNacimiento.value = ''
      password.value = ''
      passwordConfirm.value = ''
      recaptchaToken.value = ''

      window.grecaptcha.reset()

      setTimeout(() => router.push('/login'), 1800)
    } else {
      $q.notify({
        type: 'negative',
        message: data.message || 'Error al registrar',
        position: 'top',
      })
    }
  } catch (err) {
    console.error('Error en registro:', err)
    $q.notify({ type: 'negative', message: 'No se pudo conectar con el servidor', position: 'top' })
  }
}
</script>

<style scoped>
.registro {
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
.registro-card {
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
