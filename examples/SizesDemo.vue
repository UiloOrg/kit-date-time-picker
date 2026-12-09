<script setup lang="ts">
import { ref } from 'vue';

import { UDateTimePicker } from '@uilo/kit-date-time-picker';

const small = ref<Date | null>(new Date(2026, 5, 15, 9, 0));
const medium = ref<Date | null>(new Date(2026, 5, 15, 9, 30));
const large = ref<Date | null>(new Date(2026, 5, 15, 10, 0));
</script>

<template>
  <div class="demo">
    <div class="demo__row">
      <UDateTimePicker
        v-model="small"
        size="sm"
        label="小号"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="medium"
        size="md"
        label="中号"
        hour-label="小时"
        minute-label="分钟"
      />
      <UDateTimePicker
        v-model="large"
        size="lg"
        label="大号"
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
  width: var(--uilo-size-240);
  max-width: 100%;
}
</style>
