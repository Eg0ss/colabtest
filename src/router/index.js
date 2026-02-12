import About from '@/views/About.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {path: '/about', name: 'about', component: About}
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
