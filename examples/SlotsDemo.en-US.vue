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
        placeholder="30-minute step"
        label="Internal components"
        hour-label="Hour"
        minute-label="Minute"
      >
        <template #sub-component-popover-title>Panel title</template>
      </UDateTimePicker>
      <UDateTimePicker
        v-model="value"
        mobile-mode="sheet"
        mobile-layout="stacked"
        placeholder="Bottom sheet"
        label="Bottom sheet"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="value"
        mobile-layout="tabs"
        date-label="Date"
        time-label="Time"
        placeholder="Segmented layout"
        label="Segmented layout"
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
