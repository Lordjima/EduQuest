<script setup lang="ts">
const props = defineProps<{
  variant?: "default" | "primary" | "danger" | "ghost"
  size?: "sm" | "md" | "lg"
}>()

const variantClass = {
  default: "btn",
  primary: "btn btn-primary",
  danger: "btn btn-danger",
  ghost: "btn btn-ghost",
}

const sizeClass = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
}
</script>

<template>
  <button
    :class="[variantClass[props.variant ?? 'default'], sizeClass[props.size ?? 'md']]"
  >
    <slot />
  </button>
</template>
