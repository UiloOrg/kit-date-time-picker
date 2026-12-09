<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const minute = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const hour = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const second = ref<Date | null>(new Date(2026, 5, 15, 9, 30, 0));
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Minute step</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="minute"
          :step="15"
          placeholder="Every 15 minutes"
          label="Minute step"
          hour-label="Hour"
          minute-label="Minute"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Hour step</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="hour"
          :hour-step="2"
          placeholder="Every 2 hours"
          label="Hour step"
          hour-label="Hour"
          minute-label="Minute"
        />
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Second step</h3>
      <div class="demo__row">
        <UDateTimePicker
          v-model="second"
          format="yyyy-MM-dd HH:mm:ss"
          :second-step="10"
          placeholder="Every 10 seconds"
          label="Second step"
          hour-label="Hour"
          minute-label="Minute"
          second-label="Second"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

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
