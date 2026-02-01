<script setup lang="ts">
import { ref } from "vue"
import { useRouter, useRoute } from "vue-router"
import { useAuthStore } from "@/stores/auth"

const menuOpen = ref(false)

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const isActive = (path: string) => route.path === path
</script>

<template>
  <header class="navbar">
    <div class="nav-inner">

      <!-- LOGO -->
      <div class="nav-left" @click="router.push('/')">
        <span class="logo">EduQuest</span>
      </div>

      <!-- LINKS DESKTOP -->
      <nav class="nav-links">
        <button
          v-for="link in [
            { label: 'Home', to: '/' },
            { label: 'Courses', to: '/courses' }
          ]"
          :key="link.to"
          class="nav-btn"
          :class="{ active: isActive(link.to) }"
          @click="router.push(link.to)"
        >
          {{ link.label }}
        </button>
      </nav>

      <!-- RIGHT SIDE -->
      <div class="nav-right">

        <button
          v-if="auth.user && auth.user.role == 'admin'"
          class="nav-btn"
          @click="router.push('/admin')"
        >
          Admin
        </button>
        <!-- If logged in -->
        <button
          v-if="auth.user"
          class="nav-btn"
          @click="router.push('/profile')"
        >
          {{ auth.user.firstname }}
        </button>

        <!-- If not logged -->
        <div v-else class="row" style="gap:10px;">
          <button class="nav-btn" @click="router.push('/login')">Login</button>
          <button class="nav-btn primary" @click="router.push('/register')">Register</button>
        </div>

        <!-- MOBILE MENU BUTTON -->
        <button class="burger" @click="menuOpen = !menuOpen">☰</button>
      </div>
    </div>

    <!-- MOBILE DROPDOWN -->
    <div v-if="menuOpen" class="mobile-menu">
      <button
        class="mobile-item"
        @click="router.push('/') ; menuOpen = false"
      >Home</button>

      <button
        class="mobile-item"
        @click="router.push('/courses') ; menuOpen = false"
      >Courses</button>

      <button
        v-if="auth.user"
        class="mobile-item"
        @click="router.push('/profile') ; menuOpen = false"
      >Profile</button>

      <button
        v-if="!auth.user"
        class="mobile-item"
        @click="router.push('/login') ; menuOpen = false"
      >Login</button>

      <button
        v-if="!auth.user"
        class="mobile-item primary"
        @click="router.push('/register') ; menuOpen = false"
      >Register</button>
    </div>
  </header>
</template>

<style scoped>
/* ============================
   NAVBAR CONTAINER
============================ */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;

  height: 64px;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);

  display: flex;
  flex-direction: column;

  box-shadow: 0 2px 12px rgba(0,0,0,0.08);

  z-index: 9999;
}

.nav-inner {
  height: 64px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 22px;
}

/* ============================
   LEFT SIDE
============================ */
.logo {
  font-size: 22px;
  font-weight: 800;
  cursor: pointer;
}

/* ============================
   LINKS DESKTOP
============================ */
.nav-links {
  display: flex;
  gap: 18px;
}

.nav-btn {
  background: transparent;
  border: none;
  font-size: 15px;
  padding: 8px 12px;
  cursor: pointer;

  border-radius: var(--radius);

  color: var(--text);
  transition: 0.15s;
}

.nav-btn:hover {
  background: var(--bg-hover);
}

.nav-btn.active {
  background: var(--accent);
  color: black;
}

/* Primary CTA */
.nav-btn.primary {
  background: var(--accent);
  color: black;
}

.nav-btn.primary:hover {
  background: var(--accent-hover);
}

/* ============================
   RIGHT SIDE
============================ */
.nav-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

/* ============================
   MOBILE MENU
============================ */
.burger {
  display: none;
  background: transparent;
  border: none;
  font-size: 28px;
  cursor: pointer;
  padding: 4px 10px;
  color: var(--text);
}

.mobile-menu {
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  padding: 12px;

  display: flex;
  flex-direction: column;
  gap: 12px;

  animation: fadeIn .2s ease;
}

.mobile-item {
  background: transparent;
  padding: 12px;
  border-radius: var(--radius);
  border: none;
  text-align: left;
  font-size: 16px;
  cursor: pointer;
}

.mobile-item:hover {
  background: var(--bg-hover);
}

.mobile-item.primary {
  background: var(--accent);
  color: black;
}

.mobile-item.primary:hover {
  background: var(--accent-hover);
}

/* ============================
   RESPONSIVE
============================ */
@media (max-width: 850px) {
  .nav-links {
    display: none;
  }

  .burger {
    display: block;
  }
}
</style>
