<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '@/services/api'

import Card from '@/components/ui/Card.vue'
import Badge from '@/components/ui/Badge.vue'
import Spinner from '@/components/ui/Spinner.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Button from '@/components/ui/Button.vue'
import Alert from '@/components/ui/Alert.vue'
import type { Course } from '@/types/course'

const loading = ref(true)
const error = ref<string | null>(null)

const courses = ref<Course[]>([])

function euro(n: number) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  }).format(n)
}

async function load() {
  loading.value = true
  error.value = null
  try {
    const res = await api.listCourse()
    courses.value = res.courses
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

    <!-- HEADER -->
    <div class="stack" style="text-align:center; margin-bottom:22px;">
      <h1 style="margin:0;">Courses</h1>
      <p class="muted small">Explore all available learning content</p>
    </div>

    <!-- ERROR -->
    <Alert v-if="error" variant="error">{{ error }}</Alert>

    <!-- LOADING -->
    <div v-if="loading" class="row" style="justify-content:center;">
      <Spinner />
      <span class="muted small">Loading courses…</span>
    </div>

    <!-- EMPTY -->
    <EmptyState
      v-if="!loading && courses.length === 0"
      title="No courses yet"
      description="Subscribe to stay informed when new content becomes available!"
    />

    <!-- GRID OF COURSES -->
    <div
      v-if="!loading && courses.length > 0"
      class="courses-grid"
    >
      <Card
        v-for="c in courses"
        :key="c.id"
        padding="md"
        class="course-card"
        @click="$router.push(`/course/${c.id}`)"
      >
        <!-- IMAGE -->
        <div class="image-wrap" v-if="c.img">
          <img :src="c.img" :alt="c.title" />
        </div>

        <!-- TITLE -->
        <h3 style="margin-top:12px; margin-bottom:6px;">
          {{ c.title }}
        </h3>

        <!-- DESCRIPTION -->
        <p class="muted small" style="min-height:40px;">
          {{ c.description || "No description available." }}
        </p>

        <!-- PRICE -->
        <div class="row" style="justify-content:space-between;">
          <Badge variant="primary">{{ euro(c.price) }}</Badge>
          <Button size="sm" variant="ghost">View →</Button>
        </div>
      </Card>
    </div>
  </div>
</template>

<style scoped>
.courses-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

@media (max-width: 1000px) {
  .courses-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 650px) {
  .courses-grid {
    grid-template-columns: repeat(1, 1fr);
  }
}

.course-card {
  cursor: pointer;
  transition: transform .2s ease, box-shadow .2s ease;
}

.course-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
}

.image-wrap img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: var(--radius);
}
</style>
