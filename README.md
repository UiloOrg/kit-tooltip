<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://uiloorg.github.io/kit/brand/uilo-kit-lockup-dark.svg" />
    <img src="https://uiloorg.github.io/kit/brand/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UTooltip Tooltip

English | [简体中文](https://github.com/UiloOrg/kit-tooltip/blob/main/README.zh-CN.md)

Short hint on hover, focus or click with 12 placements, arrow, delays, controlled open state and automatic flipping.

- Category: Overlay
- Repository: [UiloOrg/kit-tooltip](https://github.com/UiloOrg/kit-tooltip)
- Documentation: [uiloorg.github.io/kit/components/tooltip](https://uiloorg.github.io/kit/components/tooltip)

## Install

```bash
pnpm add @uilo/kit-tooltip
```

## Usage

```ts
import { UTooltip } from '@uilo/kit-tooltip';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <UTooltip content="View the current version and changelog">
    <UButton size="sm">Version details</UButton>
  </UTooltip>
</template>
```

### Placement

```vue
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
```

### Triggers

```vue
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
```

### Delays and arrow

```vue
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
```

### Controlled open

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
```

## API

### Props

| Prop           | Type               | Default   | Description                                                       |
| -------------- | ------------------ | --------- | ----------------------------------------------------------------- |
| `appendTo?`    | `OverlayTarget`    | `—`       | Mount target; defaults to a persistent tooltip layer.             |
| `inline?`      | `boolean`          | `false`   | Render inline in the document flow for docs or embedded previews. |
| `content?`     | `string`           | `''`      | Tooltip text.                                                     |
| `placement?`   | `TooltipPlacement` | `'top'`   | Preferred placement.                                              |
| `trigger?`     | `TooltipTrigger`   | `'hover'` | Trigger mode.                                                     |
| `arrow?`       | `boolean`          | `true`    | Whether to show the arrow.                                        |
| `offset?`      | `number`           | `8`       | Distance from the trigger.                                        |
| `maxWidth?`    | `string \| number` | `280`     | Maximum bubble width.                                             |
| `openDelay?`   | `number`           | `0`       | Open delay in milliseconds.                                       |
| `closeDelay?`  | `number`           | `0`       | Close delay in milliseconds.                                      |
| `open?`        | `boolean`          | `—`       | Whether the tooltip is open; controlled when provided.            |
| `defaultOpen?` | `boolean`          | `false`   | Whether the tooltip is open by default.                           |
| `disabled?`    | `boolean`          | `false`   | Whether the tooltip is disabled.                                  |

### Events

| Event         | Payload           | Description         |
| ------------- | ----------------- | ------------------- |
| `update:open` | `[open: boolean]` | Open state changed. |

### Slots

| Slot      | Payload | Description             |
| --------- | ------- | ----------------------- |
| `default` | —       | Trigger element.        |
| `content` | —       | Custom tooltip content. |

### Type definitions

#### `OverlayTarget`

Overlay target: element, selector, or null for the default overlay container.

```ts
HTMLElement | string | null | undefined;
```

#### `TooltipPlacement`

Tooltip placement.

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

Trigger mode.

```ts
'hover' | 'focus' | 'click';
```
