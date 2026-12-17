<script setup lang="ts">
import { ref } from 'vue';

import {
  UDateTimePicker,
  type DateTimePickerExpose,
  type DateTimePickerModelValue,
  type DateTimePickerSubComponents,
} from '@uilo/kit-date-time-picker';

const basicValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const emptyValue = ref<DateTimePickerModelValue>(null);
const confirmValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const formatValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const sheetValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const sheetTabsValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const stackedValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const exposeValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const disabledValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const modeValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const subValue = ref<DateTimePickerModelValue>(new Date(2026, 5, 15, 9, 30));
const mode = ref<'popover' | 'sheet'>('popover');

const exposeRef = ref<DateTimePickerExpose | null>(null);
const disabledRef = ref<DateTimePickerExpose | null>(null);
const exposeOutput = ref('');
const basicChanges = ref(0);
const basicClears = ref(0);
const basicVisible = ref('');

const subComponents: DateTimePickerSubComponents = {
  calendar: { props: { showWeekNumbers: true } },
  columns: { props: { step: 30 } },
  popover: { props: { placement: 'top' } },
};

const readExpose = (): void => {
  const instance = exposeRef.value;
  if (!instance) {
    exposeOutput.value = 'missing';
    return;
  }
  exposeOutput.value = [
    instance.root ? instance.root.className : 'no-root',
    instance.subComponents.popover ? 'popover' : 'no-popover',
    instance.subComponents.drawer ? 'drawer' : 'no-drawer',
  ].join('|');
};

const openExpose = (): void => {
  exposeRef.value?.open();
};

const closeExpose = (): void => {
  exposeRef.value?.close();
};

const focusExpose = (): void => {
  exposeRef.value?.focus();
};

const clearExpose = (): void => {
  exposeRef.value?.clear();
};

const setExposeValue = (): void => {
  exposeValue.value = new Date(2026, 6, 8, 8, 15);
};

const openDisabledExpose = (): void => {
  disabledRef.value?.open();
};

const clearDisabledExpose = (): void => {
  disabledRef.value?.clear();
};

const toggleMode = (): void => {
  mode.value = mode.value === 'popover' ? 'sheet' : 'popover';
};

const logVisible = (open: boolean): void => {
  basicVisible.value = String(open);
};
</script>

<template>
  <div id="coverage-date-time-picker">
    <section class="coverage-date-time-picker__item">
      <UDateTimePicker
        id="dt-basic"
        v-model="basicValue"
        clearable
        show-today
        today-label="今天"
        show-now
        now-label="现在"
        date-label="日期"
        time-label="时间"
        hour-label="小时"
        minute-label="分钟"
        placeholder="基础"
        label="基础"
        @change="basicChanges += 1"
        @clear="basicClears += 1"
        @visible-change="logVisible"
      />
      <span id="dt-changes">{{ basicChanges }}</span>
      <span id="dt-clears">{{ basicClears }}</span>
      <span id="dt-visible">{{ basicVisible }}</span>
    </section>

    <section class="coverage-date-time-picker__item">
      <UDateTimePicker
        id="dt-empty"
        v-model="emptyValue"
        clearable
        show-today
        today-label="今天"
        show-now
        now-label="现在"
        date-label="日期"
        time-label="时间"
        hour-label="小时"
        minute-label="分钟"
        placeholder="空值"
        label="空值"
      />
    </section>

    <section class="coverage-date-time-picker__item">
      <UDateTimePicker
        id="dt-confirm"
        v-model="confirmValue"
        need-confirm
        clearable
        hour-label="小时"
        minute-label="分钟"
        placeholder="确认"
        label="确认"
      />
      <UDateTimePicker
        id="dt-format"
        v-model="formatValue"
        format="yyyy-MM-dd"
        hour-label="小时"
        minute-label="分钟"
        placeholder="仅日期格式"
        label="仅日期格式"
      />
    </section>

    <section class="coverage-date-time-picker__item">
      <UDateTimePicker
        id="dt-sheet"
        v-model="sheetValue"
        mobile-mode="sheet"
        date-label="日期"
        time-label="时间"
        hour-label="小时"
        minute-label="分钟"
        placeholder="底部"
        label="底部"
      />
      <UDateTimePicker
        id="dt-sheet-tabs"
        v-model="sheetTabsValue"
        mobile-mode="sheet"
        mobile-layout="tabs"
        hour-label="小时"
        minute-label="分钟"
        placeholder="底部选项卡"
        label="底部选项卡"
      />
      <UDateTimePicker
        id="dt-stacked"
        v-model="stackedValue"
        mobile-mode="sheet"
        mobile-layout="stacked"
        hour-label="小时"
        minute-label="分钟"
        placeholder="底部堆叠"
        label="底部堆叠"
      />
    </section>

    <section class="coverage-date-time-picker__item">
      <UDateTimePicker
        id="dt-expose"
        ref="exposeRef"
        v-model="exposeValue"
        clearable
        hour-label="小时"
        minute-label="分钟"
        placeholder="实例"
        label="实例"
      />
      <button id="dt-read" type="button" @click="readExpose">读取实例</button>
      <button id="dt-open" type="button" @click="openExpose">打开面板</button>
      <button id="dt-close" type="button" @click="closeExpose">关闭面板</button>
      <button id="dt-focus" type="button" @click="focusExpose">聚焦输入</button>
      <button id="dt-clear" type="button" @click="clearExpose">清空值</button>
      <button id="dt-set-value" type="button" @click="setExposeValue">更新值</button>
      <span id="dt-output">{{ exposeOutput }}</span>
    </section>

    <section class="coverage-date-time-picker__item">
      <UDateTimePicker
        id="dt-disabled"
        ref="disabledRef"
        v-model="disabledValue"
        disabled
        clearable
        show-today
        today-label="今天"
        show-now
        now-label="现在"
        hour-label="小时"
        minute-label="分钟"
        placeholder="禁用"
        label="禁用"
      />
      <button id="dt-disabled-open" type="button" @click="openDisabledExpose">打开禁用</button>
      <button id="dt-disabled-clear" type="button" @click="clearDisabledExpose">清空禁用</button>
      <UDateTimePicker
        id="dt-mode"
        v-model="modeValue"
        :mobile-mode="mode"
        hour-label="小时"
        minute-label="分钟"
        placeholder="模式切换"
        label="模式切换"
      />
      <button id="dt-toggle-mode" type="button" @click="toggleMode">切换模式</button>
      <UDateTimePicker
        id="dt-sub"
        v-model="subValue"
        :sub-components="subComponents"
        hour-label="小时"
        minute-label="分钟"
        placeholder="内部组件"
        label="内部组件"
      >
        <template #sub-component-popover-title>面板标题</template>
      </UDateTimePicker>
    </section>
  </div>
</template>

<style scoped>
.coverage-date-time-picker__item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  margin-block-end: var(--uilo-space-3);
}
</style>
