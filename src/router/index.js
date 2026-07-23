import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import AccountView from '../views/AccountView.vue'

const routes = [
  { path: '/', redirect: '/register' },
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView },
  { path: '/account/:id?', component: AccountView, props: true },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  if (to.path.startsWith('/account') && !to.params.id) {
    next('/register')
  } else {
    next()
  }
})

export default router
