<script lang="ts">
import type { CalendarEmits, CalendarProps } from '@uilo/kit-date-picker';
import type { DrawerEmits, DrawerExpose, MobileDrawerProps } from '@uilo/kit-drawer';
import type { PopoverEmits, PopoverExpose, PopoverProps, PopoverSlots } from '@uilo/kit-popover';
import type { EventHandlers } from '@uilo/kit-sub-components';
import type { TimeColumnsEmits, TimeColumnsProps } from '@uilo/kit-time-picker';

/**
 * 日期时间选择器双向绑定值；接受 `Date` 或 ISO 字符串，变化时输出 `Date`。
 * @en Date-time picker bound value; accepts a Date or ISO string and emits a Date.
 */
export type DateTimePickerModelValue = Date | string | null;

/**
 * 日期时间选择器事件值。
 * @en Date-time picker event value.
 */
export type DateTimePickerValue = Date | null;

/**
 * 内部日历配置。
 * @en Internal calendar configuration.
 */
export interface DateTimePickerCalendarPart {
  /**
   * 日历 props。
   * @en Calendar props.
   */
  props?: Partial<CalendarProps>;
  /**
   * 日历事件。
   * @en Calendar events.
   */
  events?: EventHandlers<CalendarEmits>;
}

/**
 * 内部时间列配置。
 * @en Internal time columns configuration.
 */
export interface DateTimePickerColumnsPart {
  /**
   * 时间列 props。
   * @en Time columns props.
   */
  props?: Partial<TimeColumnsProps>;
  /**
   * 时间列事件。
   * @en Time columns events.
   */
  events?: EventHandlers<TimeColumnsEmits>;
}

/**
 * 内部气泡配置。
 * @en Internal popover configuration.
 */
export interface DateTimePickerPopoverPart {
  /**
   * popover props。
   * @en Popover props.
   */
  props?: Partial<PopoverProps>;
  /**
   * popover 事件。
   * @en Popover events.
   */
  events?: EventHandlers<PopoverEmits>;
  /**
   * popover 插槽。
   * @en Popover slots.
   */
  slots?: {
    title?: PopoverSlots['title'];
  };
}

/**
 * 内部抽屉配置。
 * @en Internal drawer configuration.
 */
export interface DateTimePickerDrawerPart {
  /**
   * 抽屉 props。
   * @en Drawer props.
   */
  props?: Partial<MobileDrawerProps>;
  /**
   * 抽屉事件。
   * @en Drawer events.
   */
  events?: EventHandlers<DrawerEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部气泡。
   * @en Internal popover.
   */
  popover?: DateTimePickerPopoverPart;
  /**
   * 内部抽屉。
   * @en Internal drawer.
   */
  drawer?: DateTimePickerDrawerPart;
  /**
   * 内部日历。
   * @en Internal calendar.
   */
  calendar?: DateTimePickerCalendarPart;
  /**
   * 内部时间列。
   * @en Internal time columns.
   */
  columns?: DateTimePickerColumnsPart;
}

/** 日期时间选择器属性。 */
export interface Props {
  /**
   * 双向绑定值；接受 `Date` 或 ISO 字符串，变化时输出 `Date`。
   * @default null
   */
  modelValue?: DateTimePickerModelValue;
  /**
   * 展示格式，同时决定是否出现秒列。
   * @default 'yyyy-MM-dd HH:mm'
   */
  format?: string;
  /**
   * 可选最早日期时间。
   * @default undefined
   */
  min?: Date | string | null;
  /**
   * 可选最晚日期时间。
   * @default undefined
   */
  max?: Date | string | null;
  /**
   * 时间列可选最早时间。
   * @default undefined
   */
  minTime?: string | null;
  /**
   * 时间列可选最晚时间。
   * @default undefined
   */
  maxTime?: string | null;
  /**
   * 分钟步长。
   * @default 1
   */
  step?: number;
  /**
   * 小时步长。
   * @en Hour step.
   * @default 1
   * @defaultEn 1
   */
  hourStep?: number;
  /**
   * 秒步长。
   * @en Second step.
   * @default 1
   * @defaultEn 1
   */
  secondStep?: number;
  /**
   * 空值时的初始时间，作为时间列基准。
   * @en Initial time used as the time column base when the value is empty.
   * @default null
   * @defaultEn null
   */
  defaultTime?: string | null;
  /**
   * 滚动时是否即时提交选中。
   * @en Whether scrolling commits the selection immediately.
   * @default true
   * @defaultEn true
   */
  changeOnScroll?: boolean;
  /**
   * 是否隐藏不可选选项。
   * @en Whether to hide disabled options.
   * @default false
   * @defaultEn false
   */
  hideDisabledOptions?: boolean;
  /**
   * 返回禁用的小时列表。
   * @en Return disabled hours.
   * @default undefined
   * @defaultEn undefined
   */
  disabledHours?: () => number[];
  /**
   * 返回指定小时下禁用的分钟列表。
   * @en Return disabled minutes for the given hour.
   * @default undefined
   * @defaultEn undefined
   */
  disabledMinutes?: (hour: number) => number[];
  /**
   * 返回指定时分下禁用的秒列表。
   * @en Return disabled seconds for the given hour and minute.
   * @default undefined
   * @defaultEn undefined
   */
  disabledSeconds?: (hour: number, minute: number) => number[];
  /**
   * 自定义禁用日期规则。
   * @default undefined
   */
  disabledDate?: (date: Date) => boolean;
  /**
   * 周起始日，0 为周日、1 为周一。
   * @default 1
   */
  firstDayOfWeek?: 0 | 1;
  /**
   * 是否显示 ISO 周序号。
   * @default false
   */
  showWeekNumbers?: boolean;
  /**
   * 是否显示“今天”按钮。
   * @default false
   */
  showToday?: boolean;
  /**
   * 今天按钮文案；为空时只显示图标。
   * @default ''
   */
  todayLabel?: string;
  /**
   * 是否显示“现在”按钮。
   * @default false
   */
  showNow?: boolean;
  /**
   * “现在”按钮文案；为空时只显示图标。
   * @default ''
   */
  nowLabel?: string;
  /**
   * 是否展示确认按钮；开启后选择写入草稿，确认后提交。
   * @default false
   */
  needConfirm?: boolean;
  /**
   * 是否可清除。
   * @default false
   */
  clearable?: boolean;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   */
  readOnly?: boolean;
  /**
   * 是否必填（ARIA）。
   * @default false
   */
  required?: boolean;
  /**
   * 错误态。
   * @default false
   */
  invalid?: boolean;
  /**
   * 尺寸档位。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 占位文案。
   * @default ''
   */
  placeholder?: string;
  /**
   * 可访问名称。
   * @default ''
   */
  label?: string;
  /**
   * 触屏分段：日期段标题。
   * @default ''
   */
  dateLabel?: string;
  /**
   * 触屏分段：时间段标题。
   * @default ''
   */
  timeLabel?: string;
  /**
   * 小时列可访问名称。
   * @default ''
   */
  hourLabel?: string;
  /**
   * 分钟列可访问名称。
   * @default ''
   */
  minuteLabel?: string;
  /**
   * 秒列可访问名称。
   * @default ''
   */
  secondLabel?: string;
  /**
   * 触屏布局：auto 在两个分段标题都存在时使用分段，否则纵向堆叠。
   * @default 'auto'
   */
  mobileLayout?: 'auto' | 'stacked' | 'tabs';
  /**
   * 关联可见标签的 id。
   * @default ''
   */
  ariaLabelledby?: string;
  /**
   * 关联提示或错误文本的 id。
   * @default ''
   */
  ariaDescribedby?: string;
  /**
   * 原生 id。
   * @default ''
   */
  id?: string;
  /**
   * 浮层出现位置。
   * @default 'bottom'
   */
  placement?: 'bottom' | 'top';
  /**
   * 面板出现方式。
   * @default 'auto'
   */
  mobileMode?: 'auto' | 'popover' | 'sheet';
  /**
   * 内部组件配置。
   * @default {}
   */
  subComponents?: SubComponents;
}

/** 日期时间选择器事件。 */
export interface Emits {
  /** 绑定值变化。 */
  'update:modelValue': [value: DateTimePickerValue];
  /** 值确认变化。 */
  change: [value: DateTimePickerValue];
  /** 清空。 */
  clear: [];
  /** 面板显隐变化。 */
  visibleChange: [open: boolean];
}

/** 日期时间选择器暴露。 */
export interface Expose {
  /** 触发器根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: {
    popover: PopoverExpose | null;
    drawer: DrawerExpose | null;
  };
  /** 聚焦触发器。 */
  focus: () => void;
  /** 打开面板。 */
  open: () => void;
  /** 关闭面板。 */
  close: () => void;
  /** 清空值。 */
  clear: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize, useUiloLocale } from '@uilo/kit-config';
import { UCalendar, formatDate, parseDate, startOfDay } from '@uilo/kit-date-picker';
import { UDrawerActions, UDrawerMobile, useMobileDrawer } from '@uilo/kit-drawer';
import { UPopover } from '@uilo/kit-popover';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { UTimeColumns, parseTime } from '@uilo/kit-time-picker';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, ref, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: null,
  format: 'yyyy-MM-dd HH:mm',
  min: undefined,
  max: undefined,
  minTime: undefined,
  maxTime: undefined,
  step: 1,
  hourStep: 1,
  secondStep: 1,
  defaultTime: null,
  changeOnScroll: true,
  hideDisabledOptions: false,
  disabledHours: undefined,
  disabledMinutes: undefined,
  disabledSeconds: undefined,
  disabledDate: undefined,
  firstDayOfWeek: 1,
  showWeekNumbers: false,
  showToday: false,
  todayLabel: '',
  showNow: false,
  nowLabel: '',
  needConfirm: false,
  clearable: false,
  disabled: false,
  readOnly: false,
  required: false,
  invalid: false,
  size: 'md',
  placeholder: '',
  label: '',
  dateLabel: '',
  timeLabel: '',
  hourLabel: '',
  minuteLabel: '',
  secondLabel: '',
  mobileLayout: 'auto',
  ariaLabelledby: '',
  ariaDescribedby: '',
  id: '',
  placement: 'bottom',
  mobileMode: undefined,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UDateTimePicker', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UDateTimePicker');
defineOptions({ inheritAttrs: false });

const { locale } = useUiloLocale();

const open = ref(false);
const activeTab = ref<'date' | 'time'>('date');
const draft = ref<Date | null>(parseDate(props.modelValue));
const rootEl = ref<HTMLElement | null>(null);
const inputEl = ref<HTMLInputElement | null>(null);
const popoverRef = ref<PopoverExpose | null>(null);
const drawerRef = ref<DrawerExpose | null>(null);
const panelId = useId('u-date-time-picker-panel');

const { isSheet, sheetOpen, popoverOpen } = useMobileDrawer({
  open: () => open.value,
  mode: () => props.mobileMode,
});
const useTabs = computed(
  () =>
    isSheet.value &&
    (props.mobileLayout === 'tabs' ||
      (props.mobileLayout === 'auto' && Boolean(props.dateLabel) && Boolean(props.timeLabel))),
);
const currentValue = computed(() => parseDate(props.modelValue));
const timePattern = computed(() => {
  const matched = /HH(?::mm(?::ss)?)?/.exec(props.format);
  return matched?.[0] ?? 'HH:mm';
});
const displayText = computed(() => formatDate(currentValue.value, props.format));
const timeValue = computed(() => (draft.value ? formatDate(draft.value, timePattern.value) : null));
const hasValue = computed(() => Boolean(currentValue.value));

const emitValue = (value: DateTimePickerValue): void => {
  emit('update:modelValue', value);
  emit('change', value);
};

const usesDraft = computed(() => props.needConfirm || isSheet.value);
const canConfirm = computed(() => Boolean(draft.value));

const update = (value: Date | null): void => {
  draft.value = value;
  if (!usesDraft.value) emitValue(value);
};

const applyToday = (): void => {
  if (props.disabled || props.readOnly) return;
  const base = draft.value ?? new Date();
  const today = startOfDay(new Date());
  update(
    new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      base.getHours(),
      base.getMinutes(),
      base.getSeconds(),
    ),
  );
};

const applyNow = (): void => {
  if (props.disabled || props.readOnly) return;
  const base = draft.value ?? new Date();
  const now = new Date();
  update(
    new Date(
      base.getFullYear(),
      base.getMonth(),
      base.getDate(),
      now.getHours(),
      now.getMinutes(),
      now.getSeconds(),
    ),
  );
};

const commit = (): void => {
  emitValue(draft.value);
  open.value = false;
};

const applyDate = (value: Date): void => {
  const base = draft.value;
  const next = new Date(
    value.getFullYear(),
    value.getMonth(),
    value.getDate(),
    base?.getHours() ?? 0,
    base?.getMinutes() ?? 0,
    base?.getSeconds() ?? 0,
  );
  update(next);
};

const applyTime = (value: string): void => {
  const parts = parseTime(value);
  if (!parts) return;
  const base = draft.value ?? new Date();
  update(
    new Date(
      base.getFullYear(),
      base.getMonth(),
      base.getDate(),
      parts.hours,
      parts.minutes,
      parts.seconds,
    ),
  );
};

const clear = (): void => {
  if (props.disabled) return;
  draft.value = null;
  emitValue(null);
  emit('clear');
  void nextTick(() => inputEl.value?.focus());
};

const closePanel = (): void => {
  if (isSheet.value) draft.value = currentValue.value ?? null;
  open.value = false;
};

const onOpenChange = (value: boolean): void => {
  if (props.disabled) return;
  open.value = value;
};

watch(open, (value, previous) => {
  emit('visibleChange', value);
  if (value) {
    draft.value = currentValue.value ?? null;
    activeTab.value = 'date';
  }
  if (!value && previous) void nextTick(() => inputEl.value?.focus());
});

watch(
  () => props.modelValue,
  () => {
    draft.value = currentValue.value;
  },
  { deep: true },
);

watch(isSheet, (value) => {
  if (value) open.value = false;
});

const onTriggerKeydown = (event: KeyboardEvent): void => {
  if (props.disabled) return;
  if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
    event.preventDefault();
    open.value = true;
    return;
  }
  if (event.key === 'Escape' && open.value) {
    event.preventDefault();
    closePanel();
    return;
  }
  if ((event.key === 'Backspace' || event.key === 'Delete') && props.clearable) clear();
};

const calendarProps = computed<Partial<CalendarProps>>(() =>
  mergeSubProps(props.subComponents?.calendar?.props ?? {}, {
    modelValue: draft.value,
    mode: 'single',
    min: props.min,
    max: props.max,
    disabledDate: props.disabledDate,
    firstDayOfWeek: props.firstDayOfWeek,
    showWeekNumbers: props.subComponents?.calendar?.props?.showWeekNumbers ?? props.showWeekNumbers,
    disabled: props.disabled,
    readOnly: props.readOnly,
    label: props.label,
  }),
);
const calendarEvents = computed(() =>
  mergeSubEvents(props.subComponents?.calendar?.events, {
    'update:modelValue': (value: Date | [Date, Date | null] | null) => {
      if (value instanceof Date) applyDate(value);
    },
    panelChange: () => undefined,
  }),
);
const columnsProps = computed<Partial<TimeColumnsProps>>(() =>
  mergeSubProps(props.subComponents?.columns?.props ?? {}, {
    format: timePattern.value,
    step: props.step,
    hourStep: props.hourStep,
    secondStep: props.secondStep,
    defaultValue: props.defaultTime,
    changeOnScroll: props.changeOnScroll,
    hideDisabledOptions: props.hideDisabledOptions,
    disabledHours: props.disabledHours,
    disabledMinutes: props.disabledMinutes,
    disabledSeconds: props.disabledSeconds,
    min: props.minTime,
    max: props.maxTime,
    disabled: props.disabled,
    readOnly: props.readOnly,
    hourLabel: props.hourLabel,
    minuteLabel: props.minuteLabel,
    secondLabel: props.secondLabel,
  }),
);
const columnsEvents = computed(() =>
  mergeSubEvents(props.subComponents?.columns?.events, {
    'update:modelValue': applyTime,
  }),
);
const popoverProps = computed<Partial<PopoverProps>>(() =>
  mergeSubProps(props.subComponents?.popover?.props ?? {}, {
    open: popoverOpen.value,
    placement: props.placement,
    trigger: 'click',
    label: props.label || props.placeholder,
  }),
);
const popoverEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popover?.events, {
    'update:open': onOpenChange,
  }),
);
const popoverTitleSlot = computed(() => props.subComponents?.popover?.slots?.title);
const drawerProps = computed<MobileDrawerProps>(
  () =>
    mergeSubProps(props.subComponents?.drawer?.props ?? {}, {
      open: sheetOpen.value,
      title: props.label || props.placeholder,
    }) as MobileDrawerProps,
);
const drawerEvents = computed(() =>
  mergeSubEvents(props.subComponents?.drawer?.events, {
    'update:open': onOpenChange,
  }),
);

const exposed: Expose = {
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return { popover: popoverRef.value, drawer: drawerRef.value };
  },
  focus: () => inputEl.value?.focus(),
  open: () => {
    if (!props.disabled) open.value = true;
  },
  close: closePanel,
  clear,
};
defineExpose(exposed);
</script>

<template>
  <div ref="rootEl" class="u-date-time-picker__host" v-bind="$attrs">
    <UPopover ref="popoverRef" v-bind="popoverProps" v-on="popoverEvents">
      <div
        class="u-date-time-picker"
        :class="[
          `u-date-time-picker--${resolvedSize}`,
          {
            'is-disabled': disabled,
            'is-readonly': readOnly,
            'is-invalid': invalid,
            'is-open': open,
          },
        ]"
      >
        <input
          :id="id || undefined"
          ref="inputEl"
          class="u-date-time-picker__input"
          type="text"
          readonly
          role="combobox"
          autocomplete="off"
          :value="displayText"
          :placeholder="placeholder"
          :aria-label="label || undefined"
          :aria-labelledby="ariaLabelledby || undefined"
          :aria-describedby="ariaDescribedby || undefined"
          :aria-expanded="open"
          :aria-controls="panelId"
          aria-haspopup="dialog"
          :aria-invalid="invalid ? 'true' : undefined"
          :aria-required="required ? 'true' : undefined"
          :aria-disabled="disabled ? 'true' : undefined"
          :aria-readonly="readOnly ? 'true' : undefined"
          @keydown="onTriggerKeydown"
        />
        <button
          v-if="clearable && hasValue && !disabled && !readOnly"
          type="button"
          class="u-date-time-picker__clear"
          :aria-label="locale.common.clear"
          @click.stop="clear"
        >
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        <span class="u-date-time-picker__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18" />
            <path d="M8 3v4" />
            <path d="M16 3v4" />
            <path d="M12 13v3l2 1" />
          </svg>
        </span>
      </div>

      <template v-if="$slots['sub-component-popover-title']" #title>
        <slot name="sub-component-popover-title" />
      </template>
      <template v-else-if="popoverTitleSlot" #title>
        <component :is="popoverTitleSlot" />
      </template>

      <template #content>
        <div :id="panelId" class="u-date-time-picker__panel">
          <UCalendar v-bind="calendarProps" v-on="calendarEvents" />
          <div class="u-date-time-picker__divider" role="separator" />
          <UTimeColumns :model-value="timeValue" v-bind="columnsProps" v-on="columnsEvents" />
          <div class="u-date-time-picker__footer">
            <button
              v-if="showToday"
              type="button"
              class="u-date-time-picker__action"
              :aria-label="todayLabel || label || undefined"
              @click="applyToday"
            >
              <span v-if="todayLabel">{{ todayLabel }}</span>
              <span v-else class="u-date-time-picker__action-dot" aria-hidden="true" />
            </button>
            <button
              v-if="showNow"
              type="button"
              class="u-date-time-picker__action"
              :aria-label="nowLabel || label || undefined"
              @click="applyNow"
            >
              <span v-if="nowLabel">{{ nowLabel }}</span>
              <span v-else class="u-date-time-picker__action-dot" aria-hidden="true" />
            </button>
            <div v-if="needConfirm" class="u-date-time-picker__footer-actions">
              <button type="button" class="u-date-time-picker__action" @click="closePanel">
                {{ locale.common.cancel }}
              </button>
              <button
                type="button"
                class="u-date-time-picker__action u-date-time-picker__action--primary"
                :disabled="!canConfirm"
                @click="commit"
              >
                {{ locale.common.confirm }}
              </button>
            </div>
          </div>
        </div>
      </template>
    </UPopover>

    <UDrawerMobile v-if="isSheet" ref="drawerRef" v-bind="drawerProps" v-on="drawerEvents">
      <div :id="panelId" class="u-date-time-picker__panel">
        <div v-if="useTabs" class="u-date-time-picker__tabs" role="tablist">
          <button
            type="button"
            class="u-date-time-picker__tab"
            :class="{ 'is-active': activeTab === 'date' }"
            role="tab"
            :aria-selected="activeTab === 'date'"
            @click="activeTab = 'date'"
          >
            {{ dateLabel }}
          </button>
          <button
            type="button"
            class="u-date-time-picker__tab"
            :class="{ 'is-active': activeTab === 'time' }"
            role="tab"
            :aria-selected="activeTab === 'time'"
            @click="activeTab = 'time'"
          >
            {{ timeLabel }}
          </button>
        </div>
        <div
          v-show="!useTabs || activeTab === 'date'"
          class="u-date-time-picker__section"
          :role="useTabs ? 'tabpanel' : undefined"
        >
          <UCalendar v-bind="calendarProps" v-on="calendarEvents" />
        </div>
        <div
          v-show="!useTabs || activeTab === 'time'"
          class="u-date-time-picker__section"
          :role="useTabs ? 'tabpanel' : undefined"
        >
          <UTimeColumns :model-value="timeValue" v-bind="columnsProps" v-on="columnsEvents" />
        </div>
      </div>
      <template #footer>
        <UDrawerActions
          show-confirm
          :confirm-disabled="!canConfirm"
          @cancel="closePanel"
          @confirm="commit"
        />
      </template>
    </UDrawerMobile>
  </div>
</template>

<style scoped>
.u-date-time-picker__host {
  width: 100%;
  min-width: 0;
}

.u-date-time-picker__host :deep(.u-popover__trigger) {
  display: flex;
  width: 100%;
}

.u-date-time-picker {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: text;
  transition:
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-date-time-picker:focus-within,
.u-date-time-picker.is-open {
  border-color: var(--uilo-color-border-strong);
}

.u-date-time-picker.is-invalid {
  border-color: var(--uilo-color-state-danger);
}

.u-date-time-picker.is-disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
  opacity: 0.7;
}

.u-date-time-picker--sm {
  min-height: max(var(--uilo-control-height-sm), var(--uilo-control-height-touch-min));
}

.u-date-time-picker--md {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
}

.u-date-time-picker--lg {
  min-height: max(var(--uilo-control-height-lg), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
}

.u-date-time-picker__input {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: inherit;
  font: inherit;
  font-size: var(--uilo-font-size-input-md);
  font-variant-numeric: tabular-nums;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-date-time-picker--sm .u-date-time-picker__input {
  font-size: var(--uilo-font-size-input-sm);
}

.u-date-time-picker--lg .u-date-time-picker__input {
  font-size: var(--uilo-font-size-input-lg);
}

.u-date-time-picker__input::placeholder {
  color: var(--uilo-color-text-muted);
}

.u-date-time-picker__input:focus,
.u-date-time-picker__input:focus-visible {
  outline-style: none;
}

.u-date-time-picker__clear {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-24);
  height: var(--uilo-size-24);
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
}

.u-date-time-picker__clear svg {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.u-date-time-picker__clear path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.u-date-time-picker__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-muted);
  pointer-events: none;
}

.u-date-time-picker__icon svg {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
}

.u-date-time-picker__icon rect,
.u-date-time-picker__icon path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.u-date-time-picker__panel {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.u-date-time-picker__divider {
  height: var(--uilo-border-width-hairline);
  background: var(--uilo-color-border-default);
}

.u-date-time-picker__footer {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.u-date-time-picker__footer-actions {
  display: flex;
  gap: var(--uilo-space-2);
  margin-inline-start: auto;
}

.u-date-time-picker__action-dot {
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  border: var(--uilo-border-width-hairline) solid currentcolor;
  border-radius: var(--uilo-radius-full);
}

.u-date-time-picker__section {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.u-date-time-picker__tabs {
  display: flex;
  gap: var(--uilo-space-1);
  padding: var(--uilo-pixel-offset);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
}

.u-date-time-picker__tab {
  flex: 1;
  min-height: var(--uilo-size-44);
  padding: 0 var(--uilo-space-3);
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
  font-size: var(--uilo-font-size-16);
}

.u-date-time-picker__tab.is-active {
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-date-time-picker__action {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}

.u-date-time-picker__action--primary {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
}

.u-date-time-picker__action:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

@media (hover: hover) and (pointer: fine) {
  .u-date-time-picker:not(.is-disabled, .is-open):hover {
    border-color: var(--uilo-color-border-strong);
  }

  .u-date-time-picker__clear:hover,
  .u-date-time-picker__action:not(:disabled, .u-date-time-picker__action--primary):hover {
    background: var(--uilo-color-bg-subtle);
  }
}

@media (pointer: coarse), (any-pointer: coarse) {
  .u-date-time-picker__input {
    font-size: var(--uilo-font-size-16);
  }

  .u-date-time-picker__clear {
    width: var(--uilo-size-44);
    height: var(--uilo-size-44);
  }

  .u-date-time-picker__action {
    font-size: var(--uilo-font-size-16);
  }
}

:global(html[data-uilo-touch] .u-date-time-picker__input) {
  font-size: var(--uilo-font-size-16);
}

:global(html[data-uilo-touch] .u-date-time-picker__clear) {
  width: var(--uilo-size-44);
  height: var(--uilo-size-44);
}
</style>
