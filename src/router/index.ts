import { createRouter, createWebHistory } from '@ionic/vue-router'
import type { RouteRecordRaw } from 'vue-router'

import Login from '@/views/Login.vue'
import HomePage from '@/views/HomePage.vue'
import OwnerDashboard from '@/views/OwnerDashboard.vue'
import CheckoutFrame from '@/views/CheckoutFrame.vue'
import KasirDashboard from '@/views/KasirDashboard.vue'
import ChefDashboard from '@/views/ChefDashboard.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: Login
  },
  {
    path: '/home',
    component: HomePage
  },

  {
    path: '/customer',
    name: 'Customer',
    component: () => import('@/views/CustomerFrame.vue')
  },

  {
    path: '/checkout',
    component: CheckoutFrame
  },

  {
    path: '/kasir',
    component: KasirDashboard,
    beforeEnter: (_to, _from, next) => {
      const storedUser = localStorage.getItem('user')
      if (!storedUser) {
        next('/login')
        return
      }
      const user = JSON.parse(storedUser)
      if (user.role !== 'kasir') {
        next('/home')
        return
      }
      next()
    }
  },

  {
  path: '/chef',
  component: ChefDashboard,
  beforeEnter: (_to, _from, next) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    if (user.role !== 'chef') {
      next('/home')
    } else {
      next()
    }
  }
},

  {
    path: '/owner',
    component: OwnerDashboard,
    beforeEnter: (_to, _from, next) => {
      const storedUser = localStorage.getItem('user')
      if (!storedUser) {
        next('/login')
        return
      }
      const user = JSON.parse(storedUser)
      if (user.role !== 'owner') {
        next('/home')
        return
      }
      next()
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
