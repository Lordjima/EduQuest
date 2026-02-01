<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const props = defineProps<{
  open: boolean
  mobile?: boolean
}>()

const emit = defineEmits(['toggle', 'mobile-toggle'])

const router = useRouter()
const route = useRoute()

// Links for your admin panel
const links = [
  { label: 'Dashboard', icon: '🏠', to: '/admin' },
  { label: 'Courses', icon: '📚', to: '/admin/courses' },
  { label: 'Users', icon: '👤', to: '/admin/users' },
  { label: 'Orders', icon: '🧾', to: '/admin/orders' },
  { label: 'Subscriptions', icon: '💳', to: '/admin/subscriptions' },
  { label: 'Settings', icon: '⚙️', to: '/admin/settings' },
]

const isActive = (to: string) => route.path.startsWith(to)
</script>

<template>
  <!-- BACKDROP MOBILE -->
  <div
    v-if="mobile"
    class="sidebar-backdrop"
    @click="emit('mobile-toggle')"
  />

  <!-- SIDEBAR -->
  <aside
    class="sidebar"
    :class="[{ closed: !open }, { mobile: mobile }]"
  >
    <div class="sidebar-head">
      <h2 v-if="open" class="title">Admin</h2>

      <button class="toggle-btn" @click="emit('toggle')">
        <span v-if="open">←</span>
        <span v-else>→</span>
      </button>

      <!-- Mobile close -->
      <button
        v-if="mobile"
        class="toggle-btn mobile-close"
        @click="emit('mobile-toggle')"
      >
        ✕
      </button>
    </div>

    <nav class="menu">
      <button
        v-for="l in links"
        :key="l.to"
        class="menu-item"
        :class="{ active: isActive(l.to) }"
        @click="router.push(l.to)"
      >
        <span class="icon">{{ l.icon }}</span>
        <span v-if="open" class="label">{{ l.label }}</span>
      </button>
    </nav>
  </aside>
</template>

<style scoped>
/* BACKDROP MOBILE */
.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  z-index: 9998;
}

/* SIDEBAR */
.sidebar {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;

  width: 225px;
  background: var(--bg-card);
  border-right: 1px solid var(--border);

  padding: 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  transition: width .25s ease, transform .25s ease;
  z-index: 9999;
}

.sidebar.closed {
  width: 64px;
}

.sidebar.mobile {
  transform: translateX(0);
}

@media (max-width: 900px) {
  .sidebar {
    transform: translateX(-100%);
  }
  .sidebar.mobile {
    transform: translateX(0);
  }
}

/* HEADER SECTION */
.sidebar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.title {
  font-size: 20px;
  font-weight: 700;
}

.toggle-btn {
  background: transparent;
  border: none;
  padding: 6px 10px;
  border-radius: var(--radius);
  cursor: pointer;
  color: var(--text);
  transition: background .15s;
}

.toggle-btn:hover {
  background: var(--bg-hover);
}

/* Close button mobile */
.mobile-close {
  display: none;
}

@media (max-width: 900px) {
  .mobile-close {
    display: block;
  }
}

/* MENU */
.menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.menu-item {
  width: 100%;
  padding: 12px;
  border-radius: var(--radius);
  border: none;
  background: transparent;
  cursor: pointer;

  display: flex;
  align-items: center;
  gap: 14px;

  color: var(--text);
  font-size: 15px;

  transition: background .15s ease, color .15s ease;
}

.menu-item:hover {
  background: var(--bg-hover);
}

.menu-item.active {
  background: var(--accent);
  color: white;
}

.icon {
  font-size: 18px;
  width: 24px;
  text-align: center;
}
</style>
