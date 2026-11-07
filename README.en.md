# UTooltip Tooltip

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Short hint on hover or focus, teleported to the body and positioned against the trigger.

- Category：Overlay
- Since：0.1.0
- Docs：[tooltip](../../../docs/en/components/tooltip.md)

## Install

```bash
pnpm add @uilo/kit-tooltip
```

Import styles：

```ts
import '@uilo/kit-tooltip/style.css';
```

## Usage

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

## API

### Props

| Prop         | Type            | Default   | Description                                             |
| ------------ | --------------- | --------- | ------------------------------------------------------- |
| `appendTo?`  | `OverlayTarget` | `—`       | Mount target; defaults to the global overlay container. |
| `content?`   | `string`        | `—`       | Tooltip text.                                           |
| `placement?` | `'top'          | 'bottom'` | `'top'`                                                 | Preferred placement. |
| `disabled?`  | `boolean`       | `false`   | Whether the tooltip is disabled.                        |

### Slots

| Slot      | Description             |
| --------- | ----------------------- |
| `default` | Trigger element.        |
| `content` | Custom tooltip content. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
