import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/phase-1',
      name: 'phase-1',
      component: () => import('../views/Phase1View.vue'),
    },
    {
      path: '/phase-2',
      name: 'phase-2',
      component: () => import('../views/Phase2View.vue'),
    },
    {
      path: '/phase-3',
      name: 'phase-3',
      component: () => import('../views/Phase3View.vue'),
    },
    {
      path: '/phase-4',
      name: 'phase-4',
      component: () => import('../views/Phase4View.vue'),
    },
    {
      path: '/phase-5',
      name: 'phase-5',
      component: () => import('../views/Phase5View.vue'),
    },
    {
      path: '/phase-6',
      name: 'phase-6',
      component: () => import('../views/Phase6View.vue'),
    },
    {
      path: '/phase-7',
      name: 'phase-7',
      component: () => import('../views/Phase7View.vue'),
    },
    {
      path: '/melody-maker',
      name: 'melody-maker',
      component: () => import('../views/MelodyMakerView.vue'),
    },
  ],
})

export default router
