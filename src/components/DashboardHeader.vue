<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import { useAuthStore } from "@/stores/auth"

const props = defineProps<{
  sidebarOpen: boolean
}>()

const emit = defineEmits(["toggleSidebar", "toggleTheme", "mobileMenu"])

const auth = useAuthStore()
const router = useRouter()

const dropdown = ref(false)

function logout() {
  auth.logout()
  router.push("/login")
}
</script>

<template>
  <header
    class="admin-header"
    :class="{ closed: !sidebarOpen }"
  >
    <!-- LEFT SECTION -->
    <div class="left">
      <!-- Mobile menu -->
      <button
        class="icon-btn mobile-menu-btn"
        @click="emit('mobileMenu')"
      >
        ☰
      </button>

      <!-- Toggle sidebar -->
      <button class="icon-btn" @click="emit('toggleSidebar')">
        <span v-if="sidebarOpen">←</span>
        <span v-else>→</span>
      </button>

      <h2 class="title">Admin Panel</h2>
    </div>

    <!-- RIGHT SECTION -->
    <div class="right">
      <!-- Theme toggle -->
      <button class="icon-btn" @click="emit('toggleTheme')">
        🌙
      </button>

      <!-- User avatar -->
      <div class="user-area" @click="dropdown = !dropdown">
        <div class="avatar">
          {{ auth.user?.firstname?.[0] || "U" }}
        </div>
        <span class="username">
          {{ auth.user?.firstname }} {{ auth.user?.lastname }}
        </span>
      </div>

      <!-- DROPDOWN -->
      <div v-if="dropdown" class="dropdown">
        <button class="dropdown-item" @click="router.push('/profile')">
          👤 Profile
        </button>
        <button class="dropdown-item danger" @click="logout">
          🚪 Logout
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.admin-header {
  position: fixed;
  top: 0;
  left: 225px;
  right: 0;
  height: 64px;

  background: var(--bg-card);
  border-bottom: 1px solid var(--border);

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 18px;
  z-index: 9998;

  transition: left .25s ease;
}

.admin-header.closed {
  left: 64px;
}

/* LEFT SECTION */
.left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.title {
  font-size: 18px;
  font-weight: 600;
}

/* ICON BUTTONS */
.icon-btn {
  background: transparent;
  border: none;
  color: var(--text);
  font-size: 20px;
  padding: 6px 10px;
  border-radius: var(--radius);
  cursor: pointer;
  transition: background .15s;
}

.icon-btn:hover {
  background: var(--bg-hover);
}

/* MOBILE MENU BUTTON */
.mobile-menu-btn {
  display: none;
}

@media (max-width: 900px) {
  .mobile-menu-btn {
    display: block;
  }
}

/* RIGHT SECTION */
.right {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
}

/* USER AREA */
.user-area {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: var(--radius);
  transition: background .15s;
}

.user-area:hover {
  background: var(--bg-hover);
}

.avatar {
  width: 32px;
  height: 32px;

  background: var(--accent);
  color: black;
  font-weight: bold;

  border-radius: 999px;
  display: grid;
  place-items: center;
}

.username {
  font-size: 14px;
  color: var(--text);
}

/* DROPDOWN */
.dropdown {
  position: absolute;
  top: 52px;
  right: 0;

  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);

  min-width: 160px;
  overflow: hidden;

  box-shadow: var(--shadow);
}

.dropdown-item {
  width: 100%;
  padding: 10px 14px;

  background: transparent;
  border: none;

  text-align: left;
  cursor: pointer;
  color: var(--text);

  transition: background .15s;
}

.dropdown-item:hover {
  background: var(--bg-hover);
}

.dropdown-item.danger {
  color: #ef4444;
}

.dropdown-item.danger:hover {
  background: rgba(239, 68, 68, 0.15);
}
</style>
