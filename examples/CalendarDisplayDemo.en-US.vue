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
        placeholder="Show week numbers"
        label="Week numbers"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="sundayFirst"
        :first-day-of-week="0"
        placeholder="Sunday first"
        label="Week start"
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
