const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue'), name: 'Inicio' },
      { path: 'login', component: () => import('pages/LoginPage.vue'), name: 'Login' },
      {
        path: 'promociones',
        component: () => import('pages/PromocionesPage.vue'),
        name: 'Promociones',
      },
      { path: 'registro', component: () => import('pages/RegistroPage.vue'), name: 'Registro' },
      {
        path: 'reservar',
        component: () => import('pages/ReservarPage.vue'),
        name: 'Reservar',
        meta: { requiresAuth: true },
      },
      { path: 'contacto', component: () => import('pages/ContactoPage.vue'), name: 'Contacto' },
      { path: 'preguntas', component: () => import('pages/PreguntasPage.vue'), name: 'Preguntas' },
      {
        path: 'quienes-somos',
        component: () => import('pages/QuienesSomosPage.vue'),
        name: 'QuienesSomos',
      },
      {
        path: 'admin',
        component: () => import('pages/AdminPage.vue'),
        name: 'Admin',
        meta: { requiresAdmin: true },
      },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
