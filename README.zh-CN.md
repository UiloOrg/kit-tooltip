<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://uiloorg.github.io/kit/brand/uilo-kit-lockup-dark.svg" />
    <img src="https://uiloorg.github.io/kit/brand/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UTooltip 文字提示

[English](https://github.com/UiloOrg/kit-tooltip/blob/main/README.md) | 简体中文

悬浮、聚焦或点击时显示简短说明，支持 12 个方向、箭头、延迟、受控显示与自动翻转。

- 分类：浮层
- 仓库：[UiloOrg/kit-tooltip](https://github.com/UiloOrg/kit-tooltip)
- 文档：[uiloorg.github.io/kit/zh-CN/components/tooltip](https://uiloorg.github.io/kit/zh-CN/components/tooltip)

## 安装

```bash
pnpm add @uilo/kit-tooltip
```

## 使用

```ts
import { UTooltip } from '@uilo/kit-tooltip';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <UTooltip content="查看当前版本与更新记录">
    <UButton size="sm">版本详情</UButton>
  </UTooltip>
</template>
```

### 出现位置

```vue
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
```

### 触发方式

```vue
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
```

### 延迟与箭头

```vue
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
```

### 受控显示

```vue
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
```

## API

### 属性

| 属性           | 类型               | 默认值    | 说明                                       |
| -------------- | ------------------ | --------- | ------------------------------------------ |
| `appendTo?`    | `OverlayTarget`    | `—`       | 挂载位置；默认使用常驻 tooltip 层。        |
| `inline?`      | `boolean`          | `false`   | 内联渲染在文档流中，用于文档或嵌入式预览。 |
| `content?`     | `string`           | `''`      | 提示文本。                                 |
| `placement?`   | `TooltipPlacement` | `'top'`   | 出现位置。                                 |
| `trigger?`     | `TooltipTrigger`   | `'hover'` | 触发方式。                                 |
| `arrow?`       | `boolean`          | `true`    | 是否显示箭头。                             |
| `offset?`      | `number`           | `8`       | 与触发元素的间距。                         |
| `maxWidth?`    | `string \| number` | `280`     | 浮层最大宽度。                             |
| `openDelay?`   | `number`           | `0`       | 显示延迟，单位毫秒。                       |
| `closeDelay?`  | `number`           | `0`       | 隐藏延迟，单位毫秒。                       |
| `open?`        | `boolean`          | `—`       | 是否显示；传入时受控。                     |
| `defaultOpen?` | `boolean`          | `false`   | 默认是否显示。                             |
| `disabled?`    | `boolean`          | `false`   | 是否禁用。                                 |

### 事件

| 事件          | 参数              | 说明           |
| ------------- | ----------------- | -------------- |
| `update:open` | `[open: boolean]` | 显示状态变化。 |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 触发元素。       |
| `content` | —    | 自定义提示内容。 |

### 类型定义

#### `OverlayTarget`

浮层挂载目标：元素、选择器或 null（默认 overlay 容器）。

```ts
HTMLElement | string | null | undefined;
```

#### `TooltipPlacement`

提示位置。

```ts
| 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end'
```

#### `TooltipTrigger`

触发方式。

```ts
'hover' | 'focus' | 'click';
```
