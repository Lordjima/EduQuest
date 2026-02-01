<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import Button from '@/components/ui/Button.vue'
import Alert from '@/components/ui/Alert.vue'
import Spinner from '@/components/ui/Spinner.vue'
import ParticlesBackground from '@/components/ui/ParticlesBackground.vue'
import Spotlight from '@/components/ui/Spotlight.vue'

const email = ref('')
const password = ref('')
const error = ref<string | null>(null)
const loading = ref(false)

const auth = useAuthStore()
const router = useRouter()

async function submit() {
  error.value = null
  loading.value = true
  try {
    await auth.login(email.value, password.value)
    router.push('/')
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <ParticlesBackground />
  <Spotlight />
  <div class="page" style="max-width: 420px;">
    <Card title="Login">
      <Alert v-if="error" variant="error">{{ error }}</Alert>

      <form class="stack" @submit.prevent="submit">
        <Input label="Email" v-model="email" type="email" required />
        <Input label="Password" v-model="password" type="password" required />

        <Button type="submit" variant="primary" :disabled="loading">
          <Spinner v-if="loading" />
          <span v-else>Login</span>
        </Button>

        <RouterLink to="/register" class="muted small">No account? Register →</RouterLink>
      </form>
    </Card>
  </div>
</template>
