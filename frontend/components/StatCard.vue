<template>
  <div class="stat card">
    <div class="stat-label">{{ label }}</div>
    <div class="stat-value mono" :style="accent ? { color: accent } : {}">{{ value }}</div>
    <div v-if="hint" class="stat-hint">{{ hint }}</div>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: [String, Number],
  hint: String,
  accent: String,
});
</script>

<style scoped>
.stat {
  padding: 18px 20px;
}

.stat-label {
  font-size: 13px;
  color: var(--muted);
  margin-bottom: 8px;
}

.stat-value {
  font-size: 34px;
  font-weight: 700;
  line-height: 1;
}

.stat-hint {
  margin-top: 8px;
  font-size: 12px;
  color: var(--muted);
}
</style>
