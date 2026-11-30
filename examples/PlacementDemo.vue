<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip, type TooltipPlacement } from '@uilo/kit-tooltip';

const placements: { value: TooltipPlacement; label: string }[] = [
  { value: 'top', label: '上方居中' },
  { value: 'top-start', label: '上方起点' },
  { value: 'top-end', label: '上方终点' },
  { value: 'bottom', label: '下方居中' },
  { value: 'bottom-start', label: '下方起点' },
  { value: 'bottom-end', label: '下方终点' },
  { value: 'left', label: '左侧居中' },
  { value: 'left-start', label: '左侧起点' },
  { value: 'left-end', label: '左侧终点' },
  { value: 'right', label: '右侧居中' },
  { value: 'right-start', label: '右侧起点' },
  { value: 'right-end', label: '右侧终点' },
];
</script>

<template>
  <div class="demo-grid">
    <UTooltip
      v-for="placement in placements"
      :key="placement.value"
      :placement="placement.value"
      :content="placement.label"
      :open-delay="80"
      :close-delay="80"
    >
      <UButton variant="secondary" size="sm" block>{{ placement.value }}</UButton>
    </UTooltip>
  </div>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--uilo-space-2);
}

@media (width <= 480px) {
  .demo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
