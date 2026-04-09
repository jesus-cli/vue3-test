import {createApp} from 'vue'
import './style.css'
import App from './App.vue'
import router from "../router/router"

console.log(router());
router()
console.log(123);
createApp(App).mount('#app')
