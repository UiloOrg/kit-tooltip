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
import { useAnchorLayout, useDismiss, useZIndex } from '@uilo/kit-overlay';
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

const tooltipId = useId('u-tooltip');
const mounted = ref(false);
const triggerEl = ref<HTMLElement | null>(null);
const bubble = ref<HTMLElement | null>(null);
const innerOpen = ref(props.defaultOpen);
const coarsePointer = ref(false);
const isOpen = computed(() => props.open ?? innerOpen.value);
const resolvedTrigger = computed<TooltipTrigger>(() =>
  props.trigger === 'hover' && coarsePointer.value ? 'click' : props.trigger,
);
const zIndex = useZIndex(
  'feedback',
  computed(() => !props.inline && isOpen.value),
);
const panelSize = ref({ width: 0, height: 0 });
const layout = useAnchorLayout(triggerEl, () => props.placement, {
  offset: () => props.offset,
  panelSize,
  flip: 'space',
  arrow: () => props.arrow,
});
const style = computed(() => {
  const { left, top, ...rest } = layout.value.style;
  return {
    ...rest,
    left: `${Math.round(Number.parseFloat(left ?? '0'))}px`,
    top: `${Math.round(Number.parseFloat(top ?? '0'))}px`,
  };
});
const activeSide = computed(() => layout.value.side);
const arrowStyle = computed<Record<string, string>>(() => {
  const offset = layout.value.arrow;
  if (!offset) return {};
  const vertical = activeSide.value === 'top' || activeSide.value === 'bottom';
  const result: Record<string, string> = vertical ? { left: offset } : { top: offset };
  return result;
});
const maxWidthValue = computed(() =>
  typeof props.maxWidth === 'number'
    ? `calc(${props.maxWidth} * var(--uilo-unit))`
    : props.maxWidth,
);
const bubbleStyle = computed<Record<string, string | number> | undefined>(() => {
  if (props.inline) return undefined;
  return zIndex.value === undefined
    ? { ...style.value, maxWidth: maxWidthValue.value }
    : { ...style.value, maxWidth: maxWidthValue.value, zIndex: zIndex.value };
});

const measure = (): void => {
  const element = bubble.value;
  const next = element
    ? { width: element.offsetWidth, height: element.offsetHeight }
    : { width: 0, height: 0 };
  if (next.width !== panelSize.value.width || next.height !== panelSize.value.height) {
    panelSize.value = next;
  }
};

let showTimer: ReturnType<typeof setTimeout> | null = null;
let hideTimer: ReturnType<typeof setTimeout> | null = null;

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

useDismiss({
  active: computed(() => isOpen.value && !props.inline),
  onDismiss: () => hide(true),
  ignore: [triggerEl, bubble],
  outside: () => resolvedTrigger.value === 'click',
  event: 'pointerdown',
});

const onMouseEnter = (): void => {
  if (resolvedTrigger.value === 'hover') show();
};

const onMouseLeave = (): void => {
  if (resolvedTrigger.value === 'hover') hide();
};

const onFocusIn = (): void => {
  if (resolvedTrigger.value === 'hover' || resolvedTrigger.value === 'focus') show(true);
};

const onFocusOut = (): void => {
  if (resolvedTrigger.value === 'hover' || resolvedTrigger.value === 'focus') hide(true);
};

const onClick = (): void => {
  if (resolvedTrigger.value !== 'click') return;
  if (isOpen.value) hide(true);
  else show(true);
};

watch(
  [isOpen, () => props.inline, bubble, () => props.content, () => props.maxWidth],
  () => {
    if (!isOpen.value || props.inline) {
      if (panelSize.value.width || panelSize.value.height) {
        panelSize.value = { width: 0, height: 0 };
      }
      return;
    }
    void nextTick(measure);
  },
  { immediate: true, flush: 'post' },
);

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled) hide(true);
  },
);

onMounted(() => {
  mounted.value = true;
  coarsePointer.value = window.matchMedia('(pointer: coarse)').matches;
});

onBeforeUnmount(() => {
  clearShowTimer();
  clearHideTimer();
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
  z-index: var(--uilo-z-feedback);
  max-width: var(--uilo-size-280);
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
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  background: inherit;
  transform: rotate(45deg);
}

.u-tooltip__bubble.is-top .u-tooltip__arrow {
  bottom: calc(-1 * var(--uilo-size-4));
}

.u-tooltip__bubble.is-bottom .u-tooltip__arrow {
  top: calc(-1 * var(--uilo-size-4));
}

.u-tooltip__bubble.is-left .u-tooltip__arrow {
  right: calc(-1 * var(--uilo-size-4));
}

.u-tooltip__bubble.is-right .u-tooltip__arrow {
  left: calc(-1 * var(--uilo-size-4));
}
</style>
