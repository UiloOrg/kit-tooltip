<script setup lang="ts">
import { ref } from 'vue';

import { UTooltip } from '@uilo/kit-tooltip';

const initialOpen = true;
const disabled = ref(false);
const disabledOpen = ref(false);
const showUnmount = ref(true);

const toggleDisabled = (): void => {
  disabled.value = !disabled.value;
};

const unmount = (): void => {
  showUnmount.value = false;
};
</script>

<template>
  <div id="tooltip-coverage">
    <UTooltip :open="initialOpen" trigger="click" content="初始打开">
      <button id="tooltip-initial-trigger" type="button">初始触发</button>
    </UTooltip>
    <UTooltip v-model:open="disabledOpen" :disabled="disabled" trigger="click" content="禁用切换">
      <button id="tooltip-disabled-trigger" type="button">禁用触发</button>
    </UTooltip>
    <button id="tooltip-toggle-disabled" type="button" @click="toggleDisabled">切换禁用</button>
    <p id="tooltip-disabled-state">{{ disabledOpen ? 'open' : 'closed' }}</p>
    <UTooltip v-if="showUnmount" content="卸载测试">
      <button id="tooltip-unmount-trigger" type="button">卸载触发</button>
    </UTooltip>
    <button id="tooltip-unmount" type="button" @click="unmount">卸载提示</button>
  </div>
</template>
