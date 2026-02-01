<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { api } from '@/services/api'

import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Spinner from '@/components/ui/Spinner.vue'
import Badge from '@/components/ui/Badge.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Alert from '@/components/ui/Alert.vue'
import type { Course } from '@/types/course'
import type { User } from '@/types/user'

const loading = ref(true)
const error = ref<string | null>(null)

const courses = ref<Course[]>([])
const users = ref<User[]>([])

function euro(n: number) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  }).format(n)
}

const stats = computed(() => {
  const totalCourses = courses.value.length
  const totalUsers = users.value.length

  const totalValue = courses.value.reduce(
    (sum: number, c: any) => sum + Number(c.price || 0),
    0
  )

  const avgPrice = totalCourses > 0 ? totalValue / totalCourses : 0

  return { totalCourses, totalUsers, totalValue, avgPrice }
})

const latestCourses = computed(() => courses.value.slice(0, 5))

async function load() {
  loading.value = true
  error.value = null

  try {
    const c = await api.listCourse()
    const u = await api.listUsers()

    courses.value = c.courses
    users.value = u.users
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="stack page">

    <!-- HEADER ROW -->
    <div class="row" style="justify-content: space-between;">
      <div class="stack">
        <h1 style="margin: 0;">Dashboard</h1>
        <p class="muted small">Overview & statistics</p>
      </div>

      <Button variant="primary" @click="load" :disabled="loading">
        <Spinner v-if="loading" />
        <span v-else>Refresh</span>
      </Button>
    </div>

    <!-- ERROR -->
    <Alert v-if="error" variant="error">{{ error }}</Alert>

    <!-- LOADING -->
    <div v-if="loading" class="row">
      <Spinner />
      <span class="muted small">Loading dashboard…</span>
    </div>

    <!-- STATS CARDS -->
    <div class="stats-grid" v-if="!loading">
      <Card padding="md">
        <p class="small muted">Total Users</p>
        <p class="stat-value">{{ stats.totalUsers }}</p>
      </Card>

      <Card padding="md">
        <p class="small muted">Total Courses</p>
        <p class="stat-value">{{ stats.totalCourses }}</p>
      </Card>

      <Card padding="md">
        <p class="small muted">Avg Price</p>
        <p class="stat-value">{{ euro(stats.avgPrice) }}</p>
      </Card>

      <Card padding="md">
        <p class="small muted">Catalog Value</p>
        <p class="stat-value">{{ euro(stats.totalValue) }}</p>
      </Card>
    </div>

    <!-- LATEST COURSES -->
    <Card title="Latest Courses" padding="md" v-if="!loading">
      <!-- Empty -->
      <EmptyState
        v-if="latestCourses.length === 0"
        title="No courses yet"
        description="Create your first course to get started."
        actionLabel="Create course"
        @action="$router.push('/admin/courses')"
      />

      <!-- List -->
      <div v-else class="stack">
        <Card
          v-for="c in latestCourses"
          :key="c.id"
          padding="sm"
        >
          <div class="row" style="justify-content: space-between;">
            <div class="stack">
              <strong>{{ c.title }}</strong>
              <span class="muted small">
                {{ c.description || "No description" }}
              </span>
            </div>

            <Badge variant="primary">{{ euro(c.price) }}</Badge>
          </div>
        </Card>
      </div>
    </Card>
  </div>
</template>

<style scoped>
.stat-value {
  font-size: 28px;
  font-weight: 600;
}
</style>
