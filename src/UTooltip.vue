<script lang="ts">
/** 提示位置。
 * @en Tooltip placement. */
export type TooltipPlacement =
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
  | 'right-end';

/** 触发方式。
 * @en Trigger mode. */
export type TooltipTrigger = 'hover' | 'focus' | 'click';

let tooltipLayer: HTMLElement | null = null;

const resolveTooltipLayer = (): HTMLElement | string => {
  if (typeof document === 'undefined') return 'body';
  if (!tooltipLayer?.isConnected) {
    tooltipLayer = document.createElement('div');
    tooltipLayer.className = 'uilo-tooltip-layer';
    document.body.appendChild(tooltipLayer);
  }
  return tooltipLayer;
};

/** 文字提示属性。
 * @en Tooltip props. */
export interface Props {
  /** 挂载位置；默认使用常驻 tooltip 层。
   * @en Mount target; defaults to a persistent tooltip layer. */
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
  placement?: TooltipPlacement;
  /**
   * 触发方式。
   * @default 'hover'
   * @en Trigger mode.
   */
  trigger?: TooltipTrigger;
  /**
   * 是否显示箭头。
   * @default true
   * @en Whether to show the arrow.
   */
  arrow?: boolean;
  /**
   * 与触发元素的间距。
   * @default 8
   * @en Distance from the trigger.
   */
  offset?: number;
  /**
   * 浮层最大宽度。
   * @default 280
   * @en Maximum bubble width.
   */
  maxWidth?: string | number;
  /**
   * 显示延迟，单位毫秒。
   * @default 0
   * @en Open delay in milliseconds.
   */
  openDelay?: number;
  /**
   * 隐藏延迟，单位毫秒。
   * @default 0
   * @en Close delay in milliseconds.
   */
  closeDelay?: number;
  /**
   * 是否显示；传入时受控。
   * @en Whether the tooltip is open; controlled when provided.
   */
  open?: boolean;
  /**
   * 默认是否显示。
   * @default false
   * @en Whether the tooltip is open by default.
   */
  defaultOpen?: boolean;
  /**
   * 是否禁用。
   * @default false
   * @en Whether the tooltip is disabled.
   */
  disabled?: boolean;
}

/** 文字提示事件。
 * @en Tooltip emits. */
export interface Emits {
  /** 显示状态变化。
   * @en Open state changed. */
  'update:open': [open: boolean];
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
</script>

<script setup lang="ts">
import { useComponentEvents, useComponentProps } from '@uilo/kit-config';
import { useZIndex } from '@uilo/kit-overlay';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import type { OverlayTarget } from '@uilo/kit-overlay';

const rawProps = withDefaults(defineProps<Props>(), {
  content: '',
  placement: 'top',
  trigger: 'hover',
  arrow: true,
  offset: 8,
  maxWidth: 280,
  openDelay: 0,
  closeDelay: 0,
  open: undefined,
  defaultOpen: false,
  disabled: false,
  inline: false,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UTooltip', rawProps);
const eventDefaults = useComponentEvents('UTooltip');
const to = computed(() => props.appendTo ?? resolveTooltipLayer());
defineSlots<Slots>();

type Side = 'top' | 'bottom' | 'left' | 'right';
type Align = 'center' | 'start' | 'end';

const tooltipId = useId('u-tooltip');
const mounted = ref(false);
const triggerEl = ref<HTMLElement | null>(null);
const bubble = ref<HTMLElement | null>(null);
const innerOpen = ref(props.defaultOpen);
const isOpen = computed(() => props.open ?? innerOpen.value);
const zIndex = useZIndex(
  'feedback',
  computed(() => !props.inline && isOpen.value),
);
const style = ref<Record<string, string>>({});
const arrowStyle = ref<Record<string, string>>({});
const activeSide = ref<Side>((props.placement.split('-')[0] as Side) ?? 'top');
const maxWidthValue = computed(() =>
  typeof props.maxWidth === 'number' ? `${props.maxWidth}px` : props.maxWidth,
);
const bubbleStyle = computed<Record<string, string | number> | undefined>(() => {
  if (props.inline) return undefined;
  return zIndex.value === undefined
    ? { ...style.value, maxWidth: maxWidthValue.value }
    : { ...style.value, maxWidth: maxWidthValue.value, zIndex: zIndex.value };
});

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), Math.max(min, max));

const parsePlacement = (): { side: Side; align: Align } => {
  const [side, align = 'center'] = props.placement.split('-') as [Side, Align?];
  return { side, align: align ?? 'center' };
};

const resolveSide = (rect: DOMRect, width: number, height: number): Side => {
  const { side } = parsePlacement();
  const space = {
    top: rect.top,
    bottom: window.innerHeight - rect.bottom,
    left: rect.left,
    right: window.innerWidth - rect.right,
  };
  const opposite: Record<Side, Side> = {
    top: 'bottom',
    bottom: 'top',
    left: 'right',
    right: 'left',
  };
  const required =
    side === 'top' || side === 'bottom' ? height + props.offset : width + props.offset;
  if (space[side] < required && space[opposite[side]] > space[side]) return opposite[side];
  return side;
};

const verticalPosition = (
  rect: DOMRect,
  size: { width: number; height: number },
  side: Side,
  align: Align,
): { left: number; top: number; arrow: string } => {
  const { width, height } = size;
  const rawTop = side === 'top' ? rect.top - props.offset - height : rect.bottom + props.offset;
  const top = clamp(rawTop, 8, window.innerHeight - height - 8);
  const anchor =
    align === 'start'
      ? rect.left
      : align === 'end'
        ? rect.right - width
        : rect.left + rect.width / 2 - width / 2;
  const left = clamp(anchor, 8, window.innerWidth - width - 8);
  return {
    left,
    top,
    arrow: `${clamp(rect.left + rect.width / 2 - left, 12, Math.max(16, width - 12))}px`,
  };
};

const horizontalPosition = (
  rect: DOMRect,
  size: { width: number; height: number },
  side: Side,
  align: Align,
): { left: number; top: number; arrow: string } => {
  const { width, height } = size;
  const rawLeft = side === 'left' ? rect.left - props.offset - width : rect.right + props.offset;
  const left = clamp(rawLeft, 8, window.innerWidth - width - 8);
  const anchor =
    align === 'start'
      ? rect.top
      : align === 'end'
        ? rect.bottom - height
        : rect.top + rect.height / 2 - height / 2;
  const top = clamp(anchor, 8, window.innerHeight - height - 8);
  return {
    left,
    top,
    arrow: `${clamp(rect.top + rect.height / 2 - top, 12, Math.max(16, height - 12))}px`,
  };
};

const update = (): void => {
  const rect = triggerEl.value?.getBoundingClientRect();
  if (!rect || !bubble.value) return;
  const width = bubble.value.offsetWidth;
  const height = bubble.value.offsetHeight;
  const { align } = parsePlacement();
  const side = resolveSide(rect, width, height);
  activeSide.value = side;
  const position =
    side === 'top' || side === 'bottom'
      ? verticalPosition(rect, { width, height }, side, align)
      : horizontalPosition(rect, { width, height }, side, align);
  style.value = {
    left: `${Math.round(position.left)}px`,
    top: `${Math.round(position.top)}px`,
  };
  arrowStyle.value =
    side === 'top' || side === 'bottom' ? { left: position.arrow } : { top: position.arrow };
};

let showTimer: ReturnType<typeof setTimeout> | null = null;
let hideTimer: ReturnType<typeof setTimeout> | null = null;
let bound = false;

const clearShowTimer = (): void => {
  if (showTimer) clearTimeout(showTimer);
  showTimer = null;
};

const clearHideTimer = (): void => {
  if (hideTimer) clearTimeout(hideTimer);
  hideTimer = null;
};

const setOpen = (value: boolean): void => {
  if (isOpen.value === value) return;
  if (props.open === undefined) innerOpen.value = value;
  eventDefaults.value?.['update:open']?.(value);
  emit('update:open', value);
};

const show = (immediate = false): void => {
  if (props.disabled) return;
  clearHideTimer();
  if (isOpen.value) return;
  if (!immediate && props.openDelay > 0) {
    clearShowTimer();
    showTimer = setTimeout(() => {
      showTimer = null;
      setOpen(true);
    }, props.openDelay);
    return;
  }
  setOpen(true);
};

const hide = (immediate = false): void => {
  clearShowTimer();
  if (!isOpen.value) return;
  if (!immediate && props.closeDelay > 0) {
    clearHideTimer();
    hideTimer = setTimeout(() => {
      hideTimer = null;
      setOpen(false);
    }, props.closeDelay);
    return;
  }
  setOpen(false);
};

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') hide(true);
};

const onPointerDown = (event: PointerEvent): void => {
  const target = event.target as Node | null;
  if (!target) return;
  if (triggerEl.value?.contains(target) || bubble.value?.contains(target)) return;
  hide(true);
};

const onMouseEnter = (): void => {
  if (props.trigger === 'hover') show();
};

const onMouseLeave = (): void => {
  if (props.trigger === 'hover') hide();
};

const onFocusIn = (): void => {
  if (props.trigger === 'hover' || props.trigger === 'focus') show(true);
};

const onFocusOut = (): void => {
  if (props.trigger === 'hover' || props.trigger === 'focus') hide(true);
};

const onClick = (): void => {
  if (props.trigger !== 'click') return;
  if (isOpen.value) hide(true);
  else show(true);
};

const bindWindow = (): void => {
  if (bound || typeof window === 'undefined') return;
  bound = true;
  window.addEventListener('scroll', update, { passive: true, capture: true });
  window.addEventListener('resize', update, { passive: true });
  document.addEventListener('keydown', onKeydown);
  if (props.trigger === 'click') document.addEventListener('pointerdown', onPointerDown, true);
};

const unbindWindow = (): void => {
  if (!bound) return;
  bound = false;
  window.removeEventListener('scroll', update, { capture: true });
  window.removeEventListener('resize', update);
  document.removeEventListener('keydown', onKeydown);
  document.removeEventListener('pointerdown', onPointerDown, true);
};

watch(
  [isOpen, () => props.inline],
  ([open, inline]) => {
    if (!open || inline || typeof window === 'undefined') {
      unbindWindow();
      return;
    }
    void nextTick(() => {
      update();
      bindWindow();
    });
  },
  { immediate: true },
);

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled) hide(true);
  },
);

onMounted(() => {
  mounted.value = true;
});

onBeforeUnmount(() => {
  clearShowTimer();
  clearHideTimer();
  unbindWindow();
});
</script>

<template>
  <span
    ref="triggerEl"
    class="u-tooltip__trigger"
    :class="{ 'is-inline': inline }"
    :aria-describedby="isOpen ? tooltipId : undefined"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @click="onClick"
  >
    <slot />
  </span>
  <Teleport v-if="inline || mounted" :to="to" :disabled="inline === true">
    <div
      v-if="isOpen || inline"
      :id="tooltipId"
      ref="bubble"
      class="u-tooltip__bubble"
      :class="[`is-${activeSide}`, { 'is-inline': inline }]"
      :style="bubbleStyle"
      role="tooltip"
    >
      <slot name="content">{{ content }}</slot>
      <span
        v-if="arrow && !inline"
        class="u-tooltip__arrow"
        :style="arrowStyle"
        aria-hidden="true"
      />
    </div>
  </Teleport>
</template>

<style scoped>
.u-tooltip__trigger {
  display: inline-flex;
  max-width: 100%;
}

.u-tooltip__trigger.is-inline {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-bottom: var(--uilo-space-2);
}

.u-tooltip__bubble.is-inline {
  position: static;
  max-width: none;
  margin-inline: auto;
  box-shadow: none;
}

.u-tooltip__bubble {
  position: fixed;
  z-index: var(--uilo-z-feedback, 4000);
  max-width: 280px;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-text-primary);
  box-shadow: var(--uilo-shadow-md);
  color: var(--uilo-color-text-inverse);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-body);
  white-space: normal;
  pointer-events: none;
}

.u-tooltip__arrow {
  position: absolute;
  width: 8px;
  height: 8px;
  background: inherit;
  transform: rotate(45deg);
}

.u-tooltip__bubble.is-top .u-tooltip__arrow {
  bottom: -4px;
}

.u-tooltip__bubble.is-bottom .u-tooltip__arrow {
  top: -4px;
}

.u-tooltip__bubble.is-left .u-tooltip__arrow {
  right: -4px;
}

.u-tooltip__bubble.is-right .u-tooltip__arrow {
  left: -4px;
}
</style>
