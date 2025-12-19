<template>
  <q-page class="fondo-preguntas q-pa-xl">
    <div class="contenido-preguntas q-mx-auto">
      <h2 class="titulo">Preguntas Frecuentes</h2>
      <q-separator class="q-my-md" />

      <div class="faq-container">
        <div class="faq-item" v-for="(pregunta, index) in preguntas" :key="index">
          <div class="faq-pregunta" @click="toggle(index)">
            <span>{{ pregunta.q }}</span>
            <q-icon :name="pregunta.abierta ? 'expand_less' : 'expand_more'" size="sm" />
          </div>
          <transition name="fade">
            <div v-if="pregunta.abierta" class="faq-respuesta">
              {{ pregunta.a }}
            </div>
          </transition>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const preguntas = ref([
  {
    q: '¿Cuánto cuesta la entrada?',
    a: '$310',
    abierta: false
  },
  {
    q: '¿A partir de qué edad pagan los menores?',
    a: 'Desde los tres años o siempre que utilicen un asiento.',
    abierta: false
  },
  {
    q: '¿Hay 2×1?',
    a: 'Sí, con tarjeta MiDinero, BROU (Visa y Mastercard). Hasta julio hay 2×1 con tarjeta de crédito Anda.',
    abierta: false
  },
  {
    q: '¿Desde qué hora puedo comprar la entrada?',
    a: 'Desde 30 minutos antes de la primer función del día y siempre que estemos exhibiendo. Puedes comprar entradas para cualquier función del fin de semana.',
    abierta: false
  },
  {
    q: '¿Menor de la edad apta puede entrar?',
    a: 'Sí, siempre que venga acompañado por madre, padre o tutor legal.',
    abierta: false
  }
])

const toggle = (index) => {
  preguntas.value[index].abierta = !preguntas.value[index].abierta
}
</script>

<style scoped>
.fondo-preguntas {
  background: linear-gradient(135deg, #000000, #1a1a1a, #2c2c2c);
  color: #f5f5f5;
  min-height: 100vh;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}

.contenido-preguntas {
  max-width: 800px;
  width: 100%;
  text-align: left;
}

.titulo {
  text-align: center;
  font-size: 2.3rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.faq-container {
  margin-top: 2rem;
}

.faq-item {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  margin-bottom: 1rem;
  padding: 1rem 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  transition: background 0.3s ease;
}

.faq-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.faq-pregunta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  font-weight: 600;
  font-size: 1.1rem;
  color: #fff;
}

.faq-respuesta {
  margin-top: 0.8rem;
  font-size: 1rem;
  color: #e0e0e0;
  line-height: 1.5;
  padding-left: 0.3rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
