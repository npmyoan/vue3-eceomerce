<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'ContadorApp',
  data: () => {
    return {
      count: 0,
    }
  },
  methods: {
    increase() {
      this.count++
    },
    decrement() {
      this.count--
    },
  },
  mounted() {
    console.log(`ContadorApp mounted ${this.count}`)
  },
})
</script>

<template>
  <h1>Contador: {{ count }}</h1>
  <button @click="increase">+1</button>
  <button @click="decrement">-1</button>
</template>
