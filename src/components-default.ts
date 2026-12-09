import type {
  Emits as UDateTimePickerEmits,
  Props as UDateTimePickerProps,
} from './UDateTimePicker.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UDateTimePicker?: UiloComponentDefault<UDateTimePickerProps, UDateTimePickerEmits, object>;
  }
}
