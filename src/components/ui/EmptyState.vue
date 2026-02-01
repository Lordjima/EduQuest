<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  actionLabel?: string
}>()

defineEmits(["action"])
</script>

<template>
  <div class="stack" style="text-align:center; padding:32px;">
    <strong style="font-size:18px;">{{ title }}</strong>
    <p class="muted">{{ description }}</p>

    <button
      v-if="actionLabel"
      class="btn btn-primary"
      @click="$emit('action')"
    >
      {{ actionLabel }}
    </button>
  </div>
</template>
