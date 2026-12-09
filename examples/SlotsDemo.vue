<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        placement="top"
        mobile-mode="popover"
        :sub-components="{
          calendar: { props: { firstDayOfWeek: 0 } },
          columns: { props: { step: 30 } },
        }"
        placeholder="30 分钟步长"
        label="内部组件"
        hour-label="小时"
        minute-label="分钟"
      >
        <template #sub-component-popover-title>面板标题</template>
      </UDateTimePicker>
      <UDateTimePicker
        v-model="value"
        mobile-mode="sheet"
        mobile-layout="stacked"
        placeholder="底部面板"
        label="底部面板"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="value"
        mobile-layout="tabs"
        date-label="日期"
        time-label="时间"
        placeholder="分段布局"
        label="分段布局"
        hour-label="小时"
        minute-label="分钟"
      />
    </div>
  </div>
</template>

<style scoped>
.demo__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.demo__row > * {
  width: var(--uilo-size-280);
  max-width: 100%;
}
</style>
