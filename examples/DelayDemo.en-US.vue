<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <UTooltip
        content="Opens after 400ms, closes after 120ms"
        :open-delay="400"
        :close-delay="120"
      >
        <UButton variant="secondary">Delayed</UButton>
      </UTooltip>
      <UTooltip content="No arrow" :arrow="false">
        <UButton variant="secondary">No arrow</UButton>
      </UTooltip>
    </div>
    <p class="demo-hint">
      Open delay avoids flicker while moving across controls; close delay lets the pointer reach the
      tooltip.
    </p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
