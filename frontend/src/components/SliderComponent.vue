<template>
  <q-carousel
    animated
    swipeable
    arrows
    infinite
    height="400px"
  >
    <q-carousel-slide
      v-for="(slide, index) in slides"
      :key="index"
      :name="index"
      :img-src="slide.img"
    >
      <div class="absolute-bottom text-white q-pa-md bg-black bg-opacity-50">
        <h5>{{ slide.titulo }}</h5>
        <p>{{ slide.descripcion }}</p>
      </div>
    </q-carousel-slide>
  </q-carousel>
</template>

<script setup>
const slides = [
  {
    img: "/imagen.jpg",
    titulo: "¡Estreno exclusivo esta semana!",
    descripcion: "No te pierdas lo mejor del cine."
  },
  {
    img: "/imagen2.jpg",
    titulo: "Disfruta del mejor cine",
    descripcion: "Películas para toda la familia."
  }
]
</script>
