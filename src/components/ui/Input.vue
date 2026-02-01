<script setup lang="ts">
defineProps<{
  label?: string
  hint?: string
  error?: string
}>()

const model = defineModel()
</script>

<template>
  <div class="field">
    <label v-if="label" class="field-label">{{ label }}</label>

    <input v-model="model" />

    <small v-if="hint" class="field-hint">{{ hint }}</small>
    <small v-if="error" class="field-error">{{ error }}</small>
  </div>
</template>
