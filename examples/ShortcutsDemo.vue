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
        show-today
        today-label="今天"
        show-now
        now-label="现在"
        clearable
        placeholder="选择日期时间"
        label="快捷按钮"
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
