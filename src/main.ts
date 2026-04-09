import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from "../router/router"
console.log(router());
router()
createApp(App).mount('#app')
