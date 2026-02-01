<script setup lang="ts">
defineProps<{
  variant?: "muted" | "primary" | "success" | "danger"
}>()
</script>

<template>
  <span :class="['badge', `badge-${variant ?? 'muted'}`]">
    <slot />
  </span>
</template>
