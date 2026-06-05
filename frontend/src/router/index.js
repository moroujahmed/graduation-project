import { createRouter, createWebHistory } from 'vue-router'

import LandingPage from '../views/LandingPage.vue'
import VideosPage from '../views/VideosPage.vue'
import UploadPage from '../views/UploadPage.vue'

const routes = [
  {
    path: '/',
    name: 'Landing',
    component: LandingPage
  },
  {
    path: '/videos',
    name: 'Videos',
    component: VideosPage
  },
  {
    path: '/upload',
    name: 'Upload',
    component: UploadPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router