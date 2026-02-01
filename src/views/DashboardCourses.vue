<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { api } from '@/services/api'

import Card from '@/components/ui/Card.vue'
import Table from '@/components/ui/Table.vue'
import Button from '@/components/ui/Button.vue'
import Spinner from '@/components/ui/Spinner.vue'
import Alert from '@/components/ui/Alert.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import Modal from '@/components/ui/Modal.vue'
import Input from '@/components/ui/Input.vue'
import Textarea from '@/components/ui/Textarea.vue'
import type { Course } from '@/types/course'

const loading = ref(true)
const error = ref<string | null>(null)

const list = ref<Course[]>([])

async function load() {
  loading.value = true
  error.value = null

  try {
    const res = await api.listCourse()
    list.value = res.courses
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

/* =====================================================
   CREATE COURSE (Modal)
   ===================================================== */

const modal = ref(false)
const title = ref("")
const description = ref("")
const img = ref("")
const price = ref(0)

async function create() {
  try {
    if (!title.value || !price.value) {
      alert("Title and price are required.")
      return
    }

    await api.createCourse({
      title: title.value,
      description: description.value,
      img: img.value,
      price: Number(price.value),
    })

    modal.value = false
    title.value = ""
    description.value = ""
    img.value = ""
    price.value = 0

    await load()
  } catch (e: any) {
    alert(e.message)
  }
}

/* =====================================================
   DELETE COURSE
   ===================================================== */
async function removeCourse(id: number) {
  if (!confirm("Delete this course?")) return

  try {
    await api.removeCourse(id)
    await load()
  } catch (e: any) {
    alert(e.message)
  }
}

onMounted(load)
</script>

<template>
  <div class="stack page">

    <!-- HEADER -->
    <div class="row" style="justify-content: space-between;">
      <div class="stack">
        <h1 style="margin:0;">Courses</h1>
        <p class="muted small">Manage your learning content</p>
      </div>

      <Button variant="primary" @click="modal = true">
        + New Course
      </Button>
    </div>

    <!-- ERROR -->
    <Alert v-if="error" variant="error">{{ error }}</Alert>

    <!-- LOADING -->
    <div v-if="loading" class="row">
      <Spinner />
      <span class="muted small">Loading courses…</span>
    </div>

    <!-- EMPTY -->
    <EmptyState
      v-if="!loading && list.length === 0"
      title="No courses yet"
      description="Create your first training content"
      actionLabel="Add Course"
      @action="modal = true"
    />

    <!-- LIST -->
    <Card padding="md" v-if="list.length > 0 && !loading">
      <Table
        :columns="[
          { key: 'title', label: 'Title' },
          { key: 'price', label: 'Price (€)' },
          { key: 'actions', label: '' },
        ]"
        :rows="list.map(c => ({
          ...c,
          price: c.price + ' €',
          actions: ''
        }))"
      >
      </Table>

      <div class="stack" style="margin-top:16px;">
        <div
          class="row"
          v-for="c in list"
          :key="c.id"
          style="justify-content: space-between;"
        >
          <div class="stack">
            <strong>{{ c.title }}</strong>
            <span class="muted small">{{ c.description }}</span>
          </div>

          <div class="row">
            <Button variant="ghost" @click="$router.push(`/course/${c.id}`)">
              View
            </Button>
            <Button variant="danger" @click="removeCourse(c.id)">
              Delete
            </Button>
          </div>
        </div>
      </div>
    </Card>

    <!-- MODAL — CREATE COURSE -->
    <Modal :open="modal" title="Create a course" @close="modal = false">
      <div class="stack">
        <Input label="Title" v-model="title" />
        <Textarea label="Description" v-model="description" />
        <Input label="Image URL (optional)" v-model="img" />
        <Input label="Price (€)" v-model="price" />
      </div>

      <template #footer>
        <Button variant="ghost" @click="modal = false">Cancel</Button>
        <Button variant="primary" @click="create">Create</Button>
      </template>
    </Modal>

  </div>
</template>

<style scoped>
</style>
