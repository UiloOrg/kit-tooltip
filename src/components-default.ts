import type {
  Props as UTooltipProps,
  Emits as UTooltipEmits,
  Slots as UTooltipSlots,
} from './UTooltip.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTooltip?: UiloComponentDefault<UTooltipProps, UTooltipEmits, UTooltipSlots>;
  }
}
