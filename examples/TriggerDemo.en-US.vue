<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <div class="demo-row">
    <UTooltip content="Shown on hover, hidden on leave">
      <UButton variant="secondary">Hover trigger</UButton>
    </UTooltip>
    <UTooltip content="Shown on focus, hidden on blur" trigger="focus">
      <UButton variant="secondary">Focus trigger</UButton>
    </UTooltip>
    <UTooltip content="Click to toggle" trigger="click">
      <UButton>Click trigger</UButton>
    </UTooltip>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
