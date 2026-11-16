<script setup lang="ts">
import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <UTooltip inline content="Auto update is on">
    <span class="gallery-trigger">Auto update</span>
  </UTooltip>
</template>

<style scoped>
.gallery-trigger {
  padding: calc(var(--uilo-space-1) - 1px) calc(var(--uilo-space-2) + 2px);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
