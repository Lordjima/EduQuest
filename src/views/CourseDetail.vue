<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '@/services/api'
import { useRoute } from 'vue-router'

import Card from '@/components/ui/Card.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import Spinner from '@/components/ui/Spinner.vue'
import Alert from '@/components/ui/Alert.vue'
import type { Course } from '@/types/course'

const route = useRoute()
const loading = ref(true)
const error = ref<string | null>(null)
const course = ref<Course | null>(null)

function euro(n: number) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n)
}

async function load() {
  loading.value = true
  error.value = null
  try {
    const res = await api.getCourseById(Number(route.params.id))
    course.value = res.course
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="stack page" style="max-width:900px;">

    <!-- LOADING -->
    <div v-if="loading" class="row" style="justify-content:center;">
      <Spinner />
      <span class="muted small">Loading course…</span>
    </div>

    <!-- ERROR -->
    <Alert v-if="error" variant="error">{{ error }}</Alert>

    <!-- CONTENT -->
    <div v-if="course && !loading" class="stack">

      <!-- IMAGE BANNER -->
      <div class="banner" v-if="course.img">
        <img :src="course.img" :alt="course.title" />
      </div>

      <!-- TITLE -->
      <h1 style="margin:10px 0 0;">{{ course.title }}</h1>

      <!-- PRICE -->
      <Badge variant="primary" style="width:max-content;">
        {{ euro(course.price) }}
      </Badge>

      <!-- DESCRIPTION -->
      <Card padding="md">
        <p class="muted" style="line-height:1.6;">
          {{ course.description || "No description available." }}
        </p>
      </Card>

      <!-- ACTION BUTTON -->
      <Button variant="primary" size="lg" style="width: fit-content;">
        Buy this course →
      </Button>
    </div>

  </div>
</template>

<style scoped>
.banner img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

@media (max-width: 650px) {
  .banner img {
    height: 180px;
  }
}
</style>
