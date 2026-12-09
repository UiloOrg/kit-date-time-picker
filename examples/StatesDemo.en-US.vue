<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const normal = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const disabled = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const readonly = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const invalid = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="normal"
        required
        label="Required"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="disabled"
        disabled
        label="Disabled"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="readonly"
        read-only
        label="Read-only"
        hour-label="Hour"
        minute-label="Minute"
      />
      <UDateTimePicker
        v-model="invalid"
        invalid
        label="Invalid"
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
