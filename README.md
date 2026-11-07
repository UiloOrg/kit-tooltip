# UTooltip 文字提示

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

悬浮或聚焦时显示简短说明，浮层挂载到 body 并按触发元素定位。

- 分类：浮层
- 起始版本：0.1.0
- 文档：[tooltip](../../../docs/components/tooltip.md)

## 安装

```bash
pnpm add @uilo/kit-tooltip
```

按需引入样式：

```ts
import '@uilo/kit-tooltip/style.css';
```

## 使用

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

## API

### 属性

| 属性         | 类型            | 默认值    | 说明                                  |
| ------------ | --------------- | --------- | ------------------------------------- |
| `appendTo?`  | `OverlayTarget` | `—`       | 挂载位置；默认使用全局 overlay 容器。 |
| `content?`   | `string`        | `—`       | 提示文本。                            |
| `placement?` | `'top'          | 'bottom'` | `'top'`                               | 出现位置。 |
| `disabled?`  | `boolean`       | `false`   | 是否禁用。                            |

### 插槽

| 插槽      | 说明             |
| --------- | ---------------- |
| `default` | 触发元素。       |
| `content` | 自定义提示内容。 |

## 示例

- `BasicDemo.vue`：基础用法
