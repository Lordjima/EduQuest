<script setup lang="ts">
defineProps<{
  label?: string
  options: { value: string | number; label: string }[]
}>()

const model = defineModel()
</script>

<template>
  <div class="field">
    <label v-if="label" class="field-label">{{ label }}</label>

    <select v-model="model">
      <option v-for="o in options" :key="o.value" :value="o.value">
        {{ o.label }}
      </option>
    </select>
  </div>
</template>
