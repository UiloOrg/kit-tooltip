<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <div class="gallery-demo">
    <UTooltip inline content="Tooltip content"><UButton size="sm">Hover to view</UButton></UTooltip>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: calc(200 * var(--uilo-unit));
  padding: var(--uilo-space-2);
  border-radius: var(--uilo-radius-lg);
  background-color: var(--uilo-color-bg-subtle);
}

.gallery-demo :deep(.u-tooltip__trigger) {
  margin-bottom: var(--uilo-size-6);
}

.gallery-demo :deep(.u-tooltip__trigger .u-button) {
  height: var(--uilo-size-24);
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

.gallery-demo :deep(.u-tooltip__bubble) {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  white-space: nowrap;
  border-radius: var(--uilo-radius-sm);
  box-shadow: var(--uilo-shadow-md);
  font-size: var(--uilo-font-size-12);
}
</style>
