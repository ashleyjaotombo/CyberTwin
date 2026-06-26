<template>
  <div class="chart">
    <div v-for="(d, i) in data" :key="i" class="row">
      <div class="label">{{ d.label }}</div>
      <div class="track">
        <div
          class="bar"
          :style="{ width: pct(d.value) + '%', background: d.color || 'var(--brand)' }"
        ></div>
      </div>
      <div class="val mono">{{ d.value }}</div>
    </div>
    <div v-if="data.length === 0" class="empty">Aucune donnée à afficher</div>
  </div>
</template>

<script setup>
const props = defineProps({
  data: { type: Array, default: () => [] }, // [{ label, value, color }]
});

const max = computed(() => Math.max(1, ...props.data.map((d) => d.value)));
const pct = (v) => (v / max.value) * 100;
</script>

<style scoped>
.chart {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.row {
  display: grid;
  grid-template-columns: 150px 1fr 40px;
  align-items: center;
  gap: 12px;
}

.label {
  font-size: 13px;
  color: var(--muted);
}

.track {
  height: 14px;
  background: var(--bg);
  border-radius: 999px;
  overflow: hidden;
}

.bar {
  height: 100%;
  border-radius: 999px;
  transition: width 0.6s ease;
  min-width: 2px;
}

.val {
  text-align: right;
  font-size: 13px;
  font-weight: 700;
}

@media (max-width: 520px) {
  .row {
    grid-template-columns: 110px 1fr 32px;
  }
}
</style>
