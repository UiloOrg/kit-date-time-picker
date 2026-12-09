<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const value = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
</script>

<template>
  <div class="gallery-demo">
    <UDateTimePicker
      v-model="value"
      clearable
      placeholder="Select a date time"
      label="Date time"
      hour-label="Hour"
      minute-label="Minute"
    />
  </div>
</template>

<style scoped>
.gallery-demo {
  display: flex;
  flex-wrap: wrap;
  box-sizing: border-box;
  width: 100%;
  padding: var(--uilo-space-1);
}

.gallery-demo :deep(.u-date-time-picker) {
  width: 100%;
}
</style>
