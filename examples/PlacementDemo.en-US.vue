<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip, type TooltipPlacement } from '@uilo/kit-tooltip';

const placements: { value: TooltipPlacement; label: string }[] = [
  { value: 'top', label: 'Top center' },
  { value: 'top-start', label: 'Top start' },
  { value: 'top-end', label: 'Top end' },
  { value: 'bottom', label: 'Bottom center' },
  { value: 'bottom-start', label: 'Bottom start' },
  { value: 'bottom-end', label: 'Bottom end' },
  { value: 'left', label: 'Left center' },
  { value: 'left-start', label: 'Left start' },
  { value: 'left-end', label: 'Left end' },
  { value: 'right', label: 'Right center' },
  { value: 'right-start', label: 'Right start' },
  { value: 'right-end', label: 'Right end' },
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
