<script setup lang="ts">
defineProps<{ open: boolean; title?: string }>()
defineEmits(["close"])
</script>

<template>
  <div v-if="open" class="modal-backdrop" @click="$emit('close')">
    <div class="modal" @click.stop>
      <div class="modal-header">
        <strong>{{ title }}</strong>
      </div>

      <div class="modal-body pad-md">
        <slot />
      </div>

      <div class="modal-footer">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>
