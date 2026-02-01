<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue"

const spotlight = ref<HTMLElement | null>(null)

function move(e: MouseEvent) {
  if (!spotlight.value) return
  spotlight.value.style.setProperty("--x", e.clientX + "px")
  spotlight.value.style.setProperty("--y", e.clientY + "px")
}

onMounted(() => {
  window.addEventListener("mousemove", move)
})

onBeforeUnmount(() => {
  window.removeEventListener("mousemove", move)
})
</script>

<template>
  <div class="spotlight" ref="spotlight"></div>
</template>

<style scoped>
.spotlight {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;

  background: radial-gradient(
    200px circle at var(--x) var(--y),
    rgba(34, 211, 238, 0.22),
    transparent 80%
  );

  transition: background 0.1s ease;
}
</style>
