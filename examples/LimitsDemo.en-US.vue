<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30));

const disableWeekend = (date: Date): boolean => date.getDay() === 0 || date.getDay() === 6;
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        :min="new Date(2026, 0, 1)"
        :max="new Date(2026, 11, 31)"
        min-time="08:00"
        max-time="18:00"
        :disabled-date="disableWeekend"
        clearable
        placeholder="Weekdays 08:00–18:00"
        label="Limits"
        hour-label="Hour"
        minute-label="Minute"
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
