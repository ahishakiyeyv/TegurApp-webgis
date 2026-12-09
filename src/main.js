<<<<<<< HEAD
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')
=======
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./style.css";
import "leaflet/dist/leaflet.css";

createApp(App).use(router).mount("#app");
>>>>>>> temp-branch
