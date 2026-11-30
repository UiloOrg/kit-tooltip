<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <div class="demo-row">
    <UTooltip content="悬停显示，移出隐藏">
      <UButton variant="secondary">悬停触发</UButton>
    </UTooltip>
    <UTooltip content="聚焦显示，失焦隐藏" trigger="focus">
      <UButton variant="secondary">聚焦触发</UButton>
    </UTooltip>
    <UTooltip content="点击切换显示状态" trigger="click">
      <UButton>点击触发</UButton>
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
