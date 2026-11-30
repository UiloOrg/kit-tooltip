<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <UTooltip content="400ms 后显示，120ms 后隐藏" :open-delay="400" :close-delay="120">
        <UButton variant="secondary">延迟显示</UButton>
      </UTooltip>
      <UTooltip content="不显示箭头" :arrow="false">
        <UButton variant="secondary">无箭头</UButton>
      </UTooltip>
    </div>
    <p class="demo-hint">打开延迟避免划过时闪烁，关闭延迟让鼠标有时间移入提示。</p>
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
