<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UTooltip } from '@uilo/kit-tooltip';

const open = ref(false);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <UButton @click="open = !open">{{ open ? 'Hide tooltip' : 'Show tooltip' }}</UButton>
      <UTooltip v-model:open="open" content="Controlled from outside" trigger="click">
        <UButton variant="secondary">Controlled trigger</UButton>
      </UTooltip>
      <span class="demo-hint">State: {{ open ? 'open' : 'closed' }}</span>
    </div>
    <p class="demo-hint">Use `v-model:open` to sync the open state.</p>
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
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
