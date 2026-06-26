<template>
  <div class="gauge">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" role="img"
      :aria-label="`Score de risque ${score} sur 100, niveau ${niveauLabel(niveau)}`">
      <!-- anneau de fond -->
      <circle
        :cx="c" :cy="c" :r="r"
        fill="none" stroke="var(--border)" :stroke-width="stroke"
      />
      <!-- anneau de valeur, démarre en haut (-90°) -->
      <circle
        :cx="c" :cy="c" :r="r"
        fill="none"
        :stroke="couleur"
        :stroke-width="stroke"
        stroke-linecap="round"
        :stroke-dasharray="circ"
        :stroke-dashoffset="offset"
        :transform="`rotate(-90 ${c} ${c})`"
        class="value-ring"
      />
      <!-- chiffre central -->
      <text :x="c" :y="c - 4" text-anchor="middle" class="score" :fill="couleur">{{ score }}</text>
      <text :x="c" :y="c + 22" text-anchor="middle" class="unit">/ 100</text>
    </svg>
    <div class="level" :style="{ color: couleur }">
      Risque {{ niveauLabel(niveau) }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  score: { type: Number, default: 0 },
  niveau: { type: String, default: 'faible' },
  size: { type: Number, default: 200 },
});

const stroke = 16;
const c = computed(() => props.size / 2);
const r = computed(() => props.size / 2 - stroke);
const circ = computed(() => 2 * Math.PI * r.value);
// portion remplie selon le score
const offset = computed(() => circ.value * (1 - Math.min(100, Math.max(0, props.score)) / 100));

const couleur = computed(() => {
  const map = {
    faible: 'var(--risk-faible)',
    moyen: 'var(--risk-moyen)',
    eleve: 'var(--risk-eleve)',
  };
  return map[props.niveau] || 'var(--brand)';
});
</script>

<style scoped>
.gauge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.value-ring {
  transition: stroke-dashoffset 0.8s ease;
}

.score {
  font-family: var(--font-mono);
  font-size: 46px;
  font-weight: 700;
}

.unit {
  font-family: var(--font-mono);
  font-size: 14px;
  fill: var(--muted);
}

.level {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 16px;
}
</style>
