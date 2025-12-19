import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from 'layouts/MainLayout.vue'
import IndexPage from 'pages/IndexPage.vue'
import LoginPage from 'pages/LoginPage.vue'
import RegistroPage from 'pages/RegistroPage.vue'
import ReservarPage from 'pages/ReservarPage.vue'
import ContactoPage from 'pages/ContactoPage.vue'
import AdminPage from 'pages/AdminPage.vue'
import PromocionesPage from 'pages/PromocionesPage.vue'
import QuienesSomosPage from 'pages/QuienesSomosPage.vue'
import PreguntasPage from 'pages/PreguntasPage.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', name: 'index', component: IndexPage },
      { path: 'login', name: 'login', component: LoginPage },
      { path: 'registro', name: 'registro', component: RegistroPage },
      { path: 'reservar', name: 'reservar', component: ReservarPage },
      { path: 'promociones', name: 'promociones', component: PromocionesPage },
      { path: 'contacto', name: 'contacto', component: ContactoPage },
      { path: 'quienes-somos', name: 'quienes-somos', component: QuienesSomosPage },
      { path: 'preguntas', name: 'preguntas', component: PreguntasPage },
      {
        path: 'admin',
        name: 'admin',
        component: AdminPage,
        meta: { requiresAdmin: true }, // 🔒 Solo admins
      },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

// ✅ Verificación global de acceso
router.beforeEach((to, from, next) => {
  const rol = localStorage.getItem('rol')

  if (to.meta.requiresAdmin && rol !== 'admin') {
    next({ name: 'index' }) // bloquea si no es admin
  } else {
    next()
  }
})

export default router
