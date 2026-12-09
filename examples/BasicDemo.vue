<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | string | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <label id="basic-datetime-label" class="demo__label" for="basic-datetime">日期时间</label>
    <UDateTimePicker
      id="basic-datetime"
      v-model="value"
      clearable
      placeholder="选择日期时间"
      label="日期时间"
      aria-labelledby="basic-datetime-label"
      aria-describedby="basic-datetime-hint"
      date-label="日期"
      time-label="时间"
      hour-label="小时"
      minute-label="分钟"
    />
    <p id="basic-datetime-hint" class="demo__hint">在同一个面板内选择日期与时间。</p>
    <code class="demo__value">{{ value instanceof Date ? value.toISOString() : value }}</code>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  width: var(--uilo-size-360);
  max-width: 100%;
}

.demo__label {
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
}

.demo__hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
}

.demo__value {
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
