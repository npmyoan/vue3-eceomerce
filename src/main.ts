import { createApp } from 'vue'
// import { createPinia } from 'pinia'

// import App from './App.vue'
// import router from './router'
import ContadorApp from './exmaples/ContadorComposition.vue'

const app = createApp(ContadorApp)

// app.use(createPinia())
// app.use(router)

app.mount('#app')
