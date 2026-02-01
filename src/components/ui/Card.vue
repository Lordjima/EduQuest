<script setup lang="ts">
defineProps<{ padding?: "sm" | "md" | "lg"; title?: string }>()
</script>

<template>
  <div class="card" :class="[`pad-${padding ?? 'md'}`]">
    <h3 v-if="title" style="margin: 0 0 10px;">{{ title }}</h3>
    <slot />
  </div>
</template>
