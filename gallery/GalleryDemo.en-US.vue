<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <div class="gallery-demo">
    <UTooltip inline content="Tooltip content"><UButton>Hover me</UButton></UTooltip>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-2);
  width: 180px;
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo > * {
  flex-shrink: 0;
}

.row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.block {
  position: relative;
  width: 100%;
  height: 64px;
}

.media {
  width: 100%;
}

.bar {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.cell {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-brand-100);
  color: var(--uilo-color-brand-700);
  font-size: var(--uilo-font-size-12);
}
</style>
