<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const withWeeks = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const sundayFirst = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="withWeeks"
        show-week-numbers
        placeholder="显示周序号"
        label="周序号"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="sundayFirst"
        :first-day-of-week="0"
        placeholder="周日开始"
        label="周起始"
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
