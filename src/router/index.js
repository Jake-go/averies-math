import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Addition from '../views/Addition.vue'
import Subtraction from '../views/Subtraction.vue'
import Multiplication from '../views/Multiplication.vue'
import Division from '../views/Division.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/addition',
    name: 'Addition',
    component: Addition
  },
  {
    path: '/subtraction',
    name: 'Subtraction',
    component: Subtraction
  },
  {
    path: '/multiplication',
    name: 'Multiplication',
    component: Multiplication
  },
  {
    path: '/division',
    name: 'Division',
    component: Division
  }
]

const router = createRouter({
  history: createWebHistory('/averies-math/'),
  routes
})

export default router
