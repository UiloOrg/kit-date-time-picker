<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30, 15));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="value"
        format="yyyy-MM-dd HH:mm:ss"
        show-now
        now-label="Now"
        clearable
        placeholder="yyyy-MM-dd HH:mm:ss"
        label="With seconds"
        hour-label="Hour"
        minute-label="Minute"
        second-label="Second"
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
