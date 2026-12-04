import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/Home.vue'
import Buildings from '@/components/Buildings.vue'
import Rooms from '@/components/Rooms.vue'
import Guests from '@/components/Guests.vue'
import CreateBuilding from '@/components/CreateBuilding.vue'

const routes = [
  {path: '/', component: Home},
  {path: '/buildings', component: Buildings},
  {path: '/buildings/create/:id?', component: CreateBuilding},
  {path: '/rooms', component: Rooms},
  {path: '/guests', component: Guests},
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
