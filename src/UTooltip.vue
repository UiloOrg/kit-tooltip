<script setup lang="ts">
import { useId } from '@uilo/kit-use-id';
import { resolveOverlayContainer } from '@uilo/kit-overlay';
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';

import type { Props, Slots } from './tooltip.types';

const props = withDefaults(defineProps<Props>(), {
  content: '',
  placement: 'top',
  disabled: false,
});
const to = computed(() => resolveOverlayContainer('tooltip', props.appendTo));
defineSlots<Slots>();

const tooltipId = useId('u-tooltip');
const trigger = ref<HTMLElement | null>(null);
const open = ref(false);
const style = ref<Record<string, string>>({});

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') hide();
};

const update = (): void => {
  const rect = trigger.value?.getBoundingClientRect();
  if (!rect) return;
  const gap = 8;
  style.value = {
    top: `${props.placement === 'top' ? rect.top - gap : rect.bottom + gap}px`,
    left: `${rect.left + rect.width / 2}px`,
    transform: props.placement === 'top' ? 'translate(-50%, -100%)' : 'translate(-50%, 0)',
  };
};

const show = async (): Promise<void> => {
  if (props.disabled) return;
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
    :aria-describedby="open ? tooltipId : undefined"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
  >
    <slot />
  </span>
  <Teleport :to="to">
    <div v-if="open" :id="tooltipId" class="u-tooltip__bubble" :style="style" role="tooltip">
      <slot name="content">{{ content }}</slot>
    </div>
  </Teleport>
</template>

<style scoped>
.u-tooltip__trigger {
  display: inline-flex;
  max-width: 100%;
}

.u-tooltip__bubble {
  position: fixed;
  z-index: var(--uilo-z-tooltip, 1100);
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
