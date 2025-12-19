<template>
  <div class="q-pa-md">
    <h3 class="text-center">Tienda</h3>
    <div class="row q-col-gutter-md">
      <div class="col-6 col-md-3" v-for="i in 4" :key="i">
        <q-card>
          <q-img src="/popcorn.jpg" alt="Producto" />
          <q-card-section>
            <div class="text-h6">Combo {{ i }}</div>
            <div class="text-subtitle2">$ {{ i * 100 }}</div>
          </q-card-section>
          <q-card-actions align="right">
            <q-btn color="primary" label="Comprar" />
          </q-card-actions>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>
