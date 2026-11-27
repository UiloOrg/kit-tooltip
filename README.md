# UTooltip Tooltip

English | [简体中文](https://github.com/UiloOrg/kit-tooltip/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Short hint on hover or focus, teleported to the body and positioned against the trigger.

- Category：Overlay
- Since：0.1.0
- Repository：[UiloOrg/kit-tooltip](https://github.com/UiloOrg/kit-tooltip)
- Documentation：[uilo.dev/components/tooltip](https://uilo.dev/components/tooltip)

## Install

```bash
pnpm add @uilo/kit-tooltip
```

## Usage

```ts
import { UTooltip } from '@uilo/kit-tooltip';
```

## Examples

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

| Prop         | Type                | Default | Description                                                       |
| ------------ | ------------------- | ------- | ----------------------------------------------------------------- |
| `appendTo?`  | `OverlayTarget`     | `—`     | Mount target; defaults to the global overlay container.           |
| `inline?`    | `boolean`           | `false` | Render inline in the document flow for docs or embedded previews. |
| `content?`   | `string`            | `—`     | Tooltip text.                                                     |
| `placement?` | `'top' \| 'bottom'` | `'top'` | Preferred placement.                                              |
| `disabled?`  | `boolean`           | `false` | Whether the tooltip is disabled.                                  |

### Slots

| Slot      | Payload | Description             |
| --------- | ------- | ----------------------- |
| `default` | —       | Trigger element.        |
| `content` | —       | Custom tooltip content. |
