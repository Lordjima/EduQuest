<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import Textarea from '@/components/ui/Textarea.vue'
import Button from '@/components/ui/Button.vue'
import Alert from '@/components/ui/Alert.vue'
import Spinner from '@/components/ui/Spinner.vue'

const auth = useAuthStore()
const router = useRouter()

const firstname = ref('')
const lastname = ref('')
const email = ref('')
const password = ref('')
const phone = ref('')
const adress = ref('')
const zip = ref('')
const city = ref('')

const error = ref<string | null>(null)
const loading = ref(false)

async function submit() {
  error.value = null
  loading.value = true
  try {
    await auth.register({
      firstname: firstname.value,
      lastname: lastname.value,
      email: email.value,
      password: password.value,
      phone: phone.value,
      adress: adress.value,
      zip: zip.value,
      city: city.value,
    })
    router.push('/')
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="page" style="max-width: 520px;">
    <Card title="Create account">
      <Alert v-if="error" variant="error">{{ error }}</Alert>

      <form class="stack" @submit.prevent="submit">
        <div class="grid-2">
          <Input v-model="firstname" label="First name" required />
          <Input v-model="lastname" label="Last name" required />
        </div>

        <Input v-model="email" type="email" label="Email" required />
        <Input v-model="password" type="password" label="Password" required />

        <Input v-model="phone" label="Phone" />
        <Input v-model="adress" label="Address" />
        <div class="grid-2">
          <Input v-model="zip" label="ZIP" />
          <Input v-model="city" label="City" />
        </div>

        <Button type="submit" variant="primary" :disabled="loading">
          <Spinner v-if="loading" /> <span v-else>Register</span>
        </Button>

        <RouterLink to="/login" class="muted small">Already have an account? Login →</RouterLink>
      </form>
    </Card>
  </div>
</template>
