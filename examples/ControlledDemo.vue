<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UTooltip } from '@uilo/kit-tooltip';

const open = ref(false);
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <UButton @click="open = !open">{{ open ? '隐藏提示' : '显示提示' }}</UButton>
      <UTooltip v-model:open="open" content="由外部状态控制" trigger="click">
        <UButton variant="secondary">受控触发</UButton>
      </UTooltip>
      <span class="demo-hint">当前：{{ open ? '显示' : '隐藏' }}</span>
    </div>
    <p class="demo-hint">通过 `v-model:open` 同步显示状态。</p>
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
