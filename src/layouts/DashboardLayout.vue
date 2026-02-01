<script setup lang="ts">
import { ref, onMounted } from "vue"
import NavbarAdmin from "@/components/NavbarAdmin.vue"
import DashboardHeader from "@/components/DashboardHeader.vue"
import { useAuthStore } from "@/stores/auth"
import { useRouter } from "vue-router"

const sidebarOpen = ref(true)
const mobileSidebar = ref(false)

const auth = useAuthStore()
const router = useRouter()

// Auth guard côté component (en plus du router)
onMounted(async () => {
  if (!auth.loaded) await auth.me()
  if (!auth.user || auth.user.role !== "admin") router.push("/login")
})

function toggleTheme() {
  document.documentElement.classList.toggle("dark")
  localStorage.setItem(
    "theme",
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  )
}

// Charger thème
onMounted(() => {
  const saved = localStorage.getItem("theme")
  if (saved === "dark") {
    document.documentElement.classList.add("dark")
  }
})
</script>

<template>
  <div class="admin-wrapper">

    <!-- SIDEBAR -->
    <NavbarAdmin
      :open="sidebarOpen"
      :mobile="mobileSidebar"
      @toggle="sidebarOpen = !sidebarOpen"
      @mobile-toggle="mobileSidebar = !mobileSidebar"
    />

    <!-- HEADER -->
    <DashboardHeader
      :sidebarOpen="sidebarOpen"
      @toggleSidebar="sidebarOpen = !sidebarOpen"
      @toggleTheme="toggleTheme"
      @mobileMenu="mobileSidebar = !mobileSidebar"
    />

    <!-- MAIN CONTENT -->
    <main
      class="admin-content"
      :class="sidebarOpen ? 'open' : 'closed'"
    >
      <!-- ❗❗ INDÉPENSABLE POUR AFFICHER LE CONTENU ADMIN -->
      <RouterView />
    </main>

  </div>
</template>

<style scoped>
.admin-wrapper {
  width: 100%;
  min-height: 100vh;
}

/* Content shift */
.admin-content.open {
  margin-left: 225px;
  margin-top: 64px;
  padding: 24px;
  transition: .25s;
}

.admin-content.closed {
  margin-left: 64px;
  margin-top: 64px;
  padding: 24px;
  transition: .25s;
}

@media (max-width: 900px) {
  .admin-content {
    margin-left: 64px !important;
  }
}
</style>
