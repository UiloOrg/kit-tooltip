import type { OverlayTarget } from '@uilo/kit-overlay';

/** 文字提示属性。
 * @en Tooltip props. */
export interface Props {
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /** 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   * @en Render inline in the document flow for docs or embedded previews. */
  inline?: boolean;
  /** 提示文本。
   * @en Tooltip text. */
  content?: string;
  /**
   * 出现位置。
   * @default 'top'
   * @en Preferred placement.
   */
  placement?: 'top' | 'bottom';
  /** 是否禁用。
   * @default false
   * @en Whether the tooltip is disabled. */
  disabled?: boolean;
}

/** 文字提示插槽。
 * @en Tooltip slots. */
export interface Slots {
  /** 触发元素。
   * @en Trigger element. */
  default: () => unknown;
  /** 自定义提示内容。
   * @en Custom tooltip content. */
  content: () => unknown;
}
