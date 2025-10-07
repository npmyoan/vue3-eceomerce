<script lang="ts" setup>
import { onMounted, ref } from 'vue'
const count = ref(0)

function increase() {
  count.value++
}
function decrement() {
  count.value--
}

onMounted(() => {
  console.log(`ContadorApp mounted ${count.value}`)
})
</script>

<template>
  <h1>Contador: {{ count }}</h1>
  <button @click="increase">+1</button>
  <button @click="decrement">-1</button>
</template>
