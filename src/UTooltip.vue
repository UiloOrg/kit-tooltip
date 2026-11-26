<script lang="ts">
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
</script>

<script setup lang="ts">
import { resolveOverlayContainer, useZIndex } from '@uilo/kit-overlay';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';

const props = withDefaults(defineProps<Props & { inline?: boolean }>(), {
  content: '',
  placement: 'top',
  disabled: false,
  inline: false,
});
const targetVersion = ref(0);
const to = computed(() => {
  void targetVersion.value;
  return resolveOverlayContainer('tooltip', props.appendTo);
});
defineSlots<Slots>();

const tooltipId = useId('u-tooltip');
const trigger = ref<HTMLElement | null>(null);
const bubble = ref<HTMLElement | null>(null);
const open = ref(false);
const zIndex = useZIndex(
  'feedback',
  computed(() => !props.inline && (open.value || props.inline)),
);
const style = ref<Record<string, string>>({});
const bubbleStyle = computed(() => {
  if (props.inline) return undefined;
  return zIndex.value === undefined ? style.value : { ...style.value, zIndex: zIndex.value };
});

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') hide();
};

const resolvePlacement = (rect: DOMRect, height: number, gap: number): 'top' | 'bottom' => {
  const topSpace = rect.top;
  const bottomSpace = window.innerHeight - rect.bottom;
  if (props.placement === 'top') {
    return topSpace < height + gap && bottomSpace > topSpace ? 'bottom' : 'top';
  }
  return bottomSpace < height + gap && topSpace > bottomSpace ? 'top' : 'bottom';
};

const clampCenter = (center: number, width: number): number =>
  Math.min(
    Math.max(center, width / 2 + 8),
    Math.max(width / 2 + 8, window.innerWidth - width / 2 - 8),
  );

const update = (): void => {
  const rect = trigger.value?.getBoundingClientRect();
  if (!rect) return;
  const gap = 8;
  const height = bubble.value?.offsetHeight ?? 0;
  const width = bubble.value?.offsetWidth ?? 0;
  const placement = resolvePlacement(rect, height, gap);
  const center = clampCenter(rect.left + rect.width / 2, width);
  style.value = {
    top: `${placement === 'top' ? rect.top - gap : rect.bottom + gap}px`,
    left: `${center}px`,
    transform: placement === 'top' ? 'translate(-50%, -100%)' : 'translate(-50%, 0)',
  };
};

const show = async (): Promise<void> => {
  if (props.disabled) return;
  targetVersion.value += 1;
  open.value = true;
  await nextTick();
  update();
  window.addEventListener('scroll', update, { passive: true, capture: true });
  window.addEventListener('resize', update, { passive: true });
  document.addEventListener('keydown', onKeydown);
};

const hide = (): void => {
  open.value = false;
  window.removeEventListener('scroll', update, { capture: true });
  window.removeEventListener('resize', update);
  document.removeEventListener('keydown', onKeydown);
};

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled) hide();
  },
);

onBeforeUnmount(() => {
  window.removeEventListener('scroll', update, { capture: true });
  window.removeEventListener('resize', update);
  document.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <span
    ref="trigger"
    class="u-tooltip__trigger"
    :class="{ 'is-inline': inline }"
    :aria-describedby="open ? tooltipId : undefined"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
  >
    <slot />
  </span>
  <Teleport :to="to" :disabled="inline === true">
    <div
      v-if="open || inline"
      :id="tooltipId"
      ref="bubble"
      class="u-tooltip__bubble"
      :class="{ 'is-inline': inline }"
      :style="bubbleStyle"
      role="tooltip"
    >
      <slot name="content">{{ content }}</slot>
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
  background: var(--uilo-color-neutral-900);
  box-shadow: var(--uilo-shadow-md);
  color: var(--uilo-color-white);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-body);
  white-space: normal;
  pointer-events: none;
}
</style>
