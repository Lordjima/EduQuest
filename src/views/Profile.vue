<script setup lang="ts">
import { useAuthStore } from "@/stores/auth"
import Card from "@/components/ui/Card.vue"
import Button from "@/components/ui/Button.vue"
import Alert from "@/components/ui/Alert.vue"

const auth = useAuthStore()

function logout() {
  auth.logout()
  window.location.href = "/login"
}
</script>

<template>
  <div class="stack page" style="max-width: 650px;">

    <h1 style="margin: 0;">My Profile</h1>
    <p class="muted small">Personal information & account settings</p>

    <Alert v-if="!auth.user" variant="error">
      You must be logged in to view this page.
    </Alert>

    <Card v-else padding="md" class="profile-card">
      <div class="stack">

        <!-- AVATAR -->
        <div class="avatar">
          {{ auth.user.firstname?.[0] || "U" }}
        </div>

        <!-- INFOS -->
        <div class="stack">
          <strong style="font-size:20px;">
            {{ auth.user.firstname }} {{ auth.user.lastname }}
          </strong>

          <p class="muted small">{{ auth.user.email }}</p>
          <p class="muted small" v-if="auth.user.phone">{{ auth.user.phone }}</p>

          <div class="stack small">
            <p class="muted">{{ auth.user.adress }}</p>
            <p class="muted">{{ auth.user.zip }} {{ auth.user.city }}</p>
          </div>

          <Badge variant="primary" style="width:max-content;">
            {{ auth.user.role }}
          </Badge>
        </div>

        <!-- ACTIONS -->
        <div class="row" style="margin-top:12px;">
          <Button variant="danger" @click="logout">Logout</Button>
        </div>

      </div>
    </Card>

  </div>
</template>

<style scoped>
.profile-card {
  padding: 24px;
  display: grid;
  justify-items: center;
  text-align: center;
}

.avatar {
  width: 80px;
  height: 80px;

  background: var(--accent);
  color: black;
  font-size: 32px;
  font-weight: bold;

  border-radius: 999px;
  display: grid;
  place-items: center;

  margin-bottom: 14px;
}

@media (max-width: 600px) {
  .profile-card {
    padding: 18px;
  }
}
</style>
