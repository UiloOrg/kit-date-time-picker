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
        now-label="现在"
        clearable
        placeholder="yyyy-MM-dd HH:mm:ss"
        label="带秒"
        hour-label="小时"
        minute-label="分钟"
        second-label="秒"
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
