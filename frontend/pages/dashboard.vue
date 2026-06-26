<template>
  <div>
    <p class="eyebrow">Synthèse</p>
    <h1 class="page-title">Tableau de bord</h1>
    <p class="page-sub">Vue d'ensemble du risque cyber de l'entreprise.</p>

    <div class="kpis">
      <StatCard label="Actifs" :value="assets.count" />
      <StatCard label="Vulnérabilités" :value="vulns.count" />
      <StatCard
        label="Actifs exposés Internet"
        :value="nbExposes"
        :hint="`sur ${assets.count} actifs`"
      />
      <StatCard
        label="Score de risque"
        :value="risk.result ? risk.result.score : '—'"
        :accent="risk.result ? couleurNiveau(risk.result.niveau) : null"
        :hint="risk.result ? `Niveau ${niveauLabel(risk.result.niveau)}` : 'À calculer'"
      />
    </div>

    <div class="two-col">
      <div class="card gauge-card">
        <h3>Score de risque global</h3>
        <RiskGauge
          v-if="risk.result"
          :score="risk.result.score"
          :niveau="risk.result.niveau"
        />
        <p v-else class="empty">Aucune analyse disponible.</p>
        <button class="btn btn-primary" @click="risk.calculate()" :disabled="risk.loading">
          {{ risk.loading ? 'Calcul…' : 'Recalculer le risque' }}
        </button>
      </div>

      <div class="charts">
        <div class="card">
          <h3>Répartition des actifs par type</h3>
          <BarChart :data="assetsChart" />
        </div>
        <div class="card">
          <h3>Vulnérabilités par criticité</h3>
          <BarChart :data="critChart" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const assets = useAssetsStore();
const vulns = useVulnStore();
const risk = useRiskStore();

const nbExposes = computed(() => assets.items.filter((a) => a.expose_internet).length);

// Données pour le graphique de répartition des actifs
const assetsChart = computed(() =>
  Object.entries(assets.parType).map(([type, value]) => ({
    label: assetTypeLabel(type),
    value,
    color: 'var(--brand)',
  }))
);

// Données pour le graphique de criticité
const COULEURS_CRIT = {
  faible: 'var(--risk-faible)',
  moyenne: 'var(--risk-moyen)',
  elevee: 'var(--risk-eleve)',
  critique: 'var(--risk-eleve)',
};
const critChart = computed(() =>
  Object.entries(vulns.parCriticite).map(([crit, value]) => ({
    label: criticiteLabel(crit),
    value,
    color: COULEURS_CRIT[crit],
  }))
);

function couleurNiveau(n) {
  return { faible: 'var(--risk-faible)', moyen: 'var(--risk-moyen)', eleve: 'var(--risk-eleve)' }[n];
}

onMounted(async () => {
  await Promise.all([assets.fetch(), vulns.fetch()]);
  await risk.calculate();
});
</script>

<style scoped>
.kpis {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.two-col {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 16px;
  align-items: start;
}

.gauge-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}

.gauge-card h3 {
  align-self: flex-start;
}

.charts {
  display: grid;
  gap: 16px;
}

@media (max-width: 900px) {
  .kpis {
    grid-template-columns: repeat(2, 1fr);
  }
  .two-col {
    grid-template-columns: 1fr;
  }
}
</style>
