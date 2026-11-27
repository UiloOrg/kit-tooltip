# UTooltip 文字提示

[English](https://github.com/UiloOrg/kit-tooltip/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

悬浮或聚焦时显示简短说明，浮层挂载到 body 并按触发元素定位。

- 分类：浮层
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-tooltip](https://github.com/UiloOrg/kit-tooltip)
- 文档：[uilo.dev/zh-CN/components/tooltip](https://uilo.dev/zh-CN/components/tooltip)

## 安装

```bash
pnpm add @uilo/kit-tooltip
```

## 使用

```ts
import { UTooltip } from '@uilo/kit-tooltip';
```

## 示例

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

| 属性         | 类型                | 默认值  | 说明                                       |
| ------------ | ------------------- | ------- | ------------------------------------------ |
| `appendTo?`  | `OverlayTarget`     | `—`     | 挂载位置；默认使用全局 overlay 容器。      |
| `inline?`    | `boolean`           | `false` | 内联渲染在文档流中，用于文档或嵌入式预览。 |
| `content?`   | `string`            | `—`     | 提示文本。                                 |
| `placement?` | `'top' \| 'bottom'` | `'top'` | 出现位置。                                 |
| `disabled?`  | `boolean`           | `false` | 是否禁用。                                 |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 触发元素。       |
| `content` | —    | 自定义提示内容。 |
