import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Courses from '@/views/Courses.vue'
import CourseDetail from '@/views/CourseDetail.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import Profile from '@/views/Profile.vue'

import DashboardLayout from '@/layouts/DashboardLayout.vue'
import Dashboard from '@/views/Dashboard.vue'
import DashboardCourses from '@/views/DashboardCourses.vue'

import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // PUBLIC
    { path: '/', name: 'home', component: Home },
    { path: '/courses', name: 'courses', component: Courses },
    { path: '/course/:id', name: 'course-detail', component: CourseDetail },

    { path: '/login', name: 'login', component: Login },
    { path: '/register', name: 'register', component: Register },

    // USER ONLY
    { path: '/profile', name: 'profile', component: Profile },

    // ADMIN LAYOUT (protected)
    {
      path: '/admin',
      component: DashboardLayout,
      children: [
        { path: '', name: 'admin-dashboard', component: Dashboard },
        { path: 'courses', name: 'admin-courses', component: DashboardCourses },

        // future admin sections:
        // { path: 'users', component: DashboardUsers }
        // { path: 'orders', component: DashboardOrders }
        // { path: 'subscriptions', component: DashboardSubs }
      ]
    },

    // FALLBACK
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ]
})

/* ============================================================
   🔐 GLOBAL GUARDS — AUTH + ADMIN PROTECTION
   ============================================================ */

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  // Charge la session si pas encore chargée
  if (!auth.loaded) {
    await auth.me()
  }

  // Pages protégées utilisateur
  if (to.path.startsWith('/profile') && !auth.user) {
    return '/login'
  }

  // PAGES ADMIN : role === 'admin'
  if (to.path.startsWith('/admin')) {
    if (!auth.user) return '/login'
    if (auth.user.role !== 'admin') return '/'
  }
})

export default router
