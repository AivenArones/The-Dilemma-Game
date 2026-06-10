import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import 'wired-elements'
import 'roughness/dist/style.css'
import roughness from 'roughness'

createApp(App).use(router).mount('#app')
