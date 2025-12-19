<template>
  <q-layout view="lHh Lpr lFf">
    <!-- 🔝 BARRA SUPERIOR -->
    <q-header elevated class="barra-navegacion">
      <q-toolbar>
        <!-- BOTÓN HAMBURGUESA -->
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menú"
          @click="toggleDrawer"
          class="q-mr-sm text-white"
        />

        <!-- LOGO -->
        <q-toolbar-title class="text-white text-weight-bold"> Cine Chaplin </q-toolbar-title>

        <!-- BOTONES LOGIN / LOGOUT -->
        <template v-if="!isLoggedIn">
          <q-btn label="Iniciar sesión" class="boton-login" flat rounded @click="irLogin" />
        </template>

        <template v-else>
          <q-btn label="Cerrar sesión" flat rounded color="negative" @click="logout" />
        </template>
      </q-toolbar>
    </q-header>

    <!-- 🧭 MENÚ LATERAL -->
    <q-drawer v-model="drawer" side="left" overlay class="drawer-estilo">
      <q-list separator>
        <q-item clickable :to="{ name: 'index' }" @click="drawer = false" class="drawer-item">
          <q-item-section avatar><q-icon name="home" /></q-item-section>
          <q-item-section>Inicio</q-item-section>
        </q-item>

        <q-item clickable :to="{ name: 'registro' }" @click="drawer = false" class="drawer-item">
          <q-item-section avatar><q-icon name="person_add" /></q-item-section>
          <q-item-section>Registro</q-item-section>
        </q-item>

        <q-item clickable :to="{ name: 'promociones' }" @click="drawer = false" class="drawer-item">
          <q-item-section avatar><q-icon name="local_offer" /></q-item-section>
          <q-item-section>Promociones</q-item-section>
        </q-item>

        <!-- 🆕 NUEVAS OPCIONES -->
        <q-item clickable :to="{ name: 'preguntas' }" @click="drawer = false" class="drawer-item">
          <q-item-section avatar><q-icon name="help_outline" /></q-item-section>
          <q-item-section>Preguntas Frecuentes</q-item-section>
        </q-item>

        <q-item clickable :to="{ name: 'quienes-somos' }" @click="drawer = false" class="drawer-item">
          <q-item-section avatar><q-icon name="groups" /></q-item-section>
          <q-item-section>Quiénes Somos</q-item-section>
        </q-item>

        <!-- 🔒 PANEL ADMIN - Solo visible si es admin -->
        <q-item
          v-if="isLoggedIn && rol === 'admin'"
          clickable
          :to="{ name: 'admin' }"
          @click="drawer = false"
          class="drawer-item text-primary"
        >
          <q-item-section avatar><q-icon name="settings" /></q-item-section>
          <q-item-section>Panel Administrador</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <!-- CONTENIDO -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- FOOTER -->
    <q-footer class="bg-grey-9 text-white text-center q-pa-sm">
      <div>© 2025 Cine Chaplin - Todos los derechos reservados</div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const drawer = ref(false)
const router = useRouter()
const isLoggedIn = ref(false)
const rol = ref(null)

function toggleDrawer() {
  drawer.value = !drawer.value
}

function irLogin() {
  router.push('/login')
}

function logout() {
  localStorage.removeItem('user')
  localStorage.removeItem('rol')
  isLoggedIn.value = false
  rol.value = null
  router.push('/')
}

// ✅ Detectar login y rol
onMounted(() => {
  actualizarEstado()

  // Escuchar cambios del login en otras pestañas
  window.addEventListener('storage', () => {
    actualizarEstado()
  })
})

function actualizarEstado() {
  const user = localStorage.getItem('user')
  const rolGuardado = localStorage.getItem('rol')

  isLoggedIn.value = !!user

  // Asegurarnos de que el rol se lea bien (sin comillas ni espacios)
  rol.value = rolGuardado ? rolGuardado.replace(/"/g, '').trim() : null

  console.log('🔍 Usuario logueado:', isLoggedIn.value)
  console.log('🔍 Rol detectado:', rol.value)
}
</script>

<style scoped>
.barra-navegacion {
  background-color: #1c1c1c;
}

.drawer-estilo {
  background-color: #2c2c2c;
  color: white;
}

.drawer-item:hover {
  background-color: #424242;
}

.boton-login {
  color: white;
  border: 1px solid white;
  margin-right: 8px;
}
</style>
