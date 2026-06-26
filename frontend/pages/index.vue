<template>
  <div>
    <section class="hero">
      <p class="eyebrow">Simulateur de risque cyber · PME</p>
      <h1 class="hero-title">
        Le jumeau numérique<br />du risque cyber de votre entreprise.
      </h1>
      <p class="hero-sub">
        CyberTwin modélise votre parc informatique, recense ses vulnérabilités
        et calcule un score de risque en temps réel — pour savoir où agir en premier.
      </p>

      <div class="hero-actions">
        <NuxtLink to="/dashboard" class="btn btn-primary">Voir le tableau de bord</NuxtLink>
        <NuxtLink to="/actifs" class="btn">Gérer les actifs</NuxtLink>
      </div>
    </section>

    <section class="snapshot card">
      <div class="snap-left">
        <p class="eyebrow">État courant</p>
        <h2 v-if="company">{{ company.nom }}</h2>
        <p class="page-sub" v-if="company">{{ company.secteur }}</p>
        <button class="btn btn-primary" @click="analyser" :disabled="risk.loading">
          {{ risk.loading ? 'Analyse…' : 'Lancer l\'analyse' }}
        </button>
      </div>
      <div class="snap-right">
        <RiskGauge
          v-if="risk.result"
          :score="risk.result.score"
          :niveau="risk.result.niveau"
          :size="170"
        />
        <p v-else class="muted">Lance l'analyse pour afficher le score de risque global.</p>
      </div>
    </section>

    <section class="steps">
      <div class="card step">
        <span class="step-n mono">01</span>
        <h3>Décrire l'entreprise</h3>
        <p>Secteur, effectif, serveurs, services exposés sur Internet.</p>
      </div>
      <div class="card step">
        <span class="step-n mono">02</span>
        <h3>Inventorier les actifs</h3>
        <p>Serveurs, bases de données, postes, équipements réseau.</p>
      </div>
      <div class="card step">
        <span class="step-n mono">03</span>
        <h3>Recenser les vulnérabilités</h3>
        <p>Avec un niveau de criticité par faille identifiée.</p>
      </div>
      <div class="card step">
        <span class="step-n mono">04</span>
        <h3>Évaluer le risque</h3>
        <p>Score global, répartition et recommandations de sécurité.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
const companyStore = useCompanyStore();
const risk = useRiskStore();
const { company } = storeToRefs(companyStore);

onMounted(() => companyStore.fetch());

const analyser = () => risk.calculate();
</script>

<style scoped>
.hero {
  padding: 40px 0 48px;
}

.hero-title {
  font-size: clamp(32px, 5vw, 52px);
  line-height: 1.05;
  margin-bottom: 18px;
}

.hero-sub {
  color: var(--muted);
  max-width: 620px;
  font-size: 17px;
  margin-bottom: 28px;
}

.hero-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.snapshot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.snap-left h2 {
  font-size: 24px;
  margin-bottom: 2px;
}

.snap-right {
  min-width: 200px;
  display: flex;
  justify-content: center;
}

.muted {
  color: var(--muted);
  max-width: 220px;
  text-align: center;
}

.steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.step-n {
  color: var(--brand);
  font-size: 13px;
  font-weight: 700;
}

.step h3 {
  font-size: 17px;
  margin: 10px 0 6px;
}

.step p {
  color: var(--muted);
  font-size: 14px;
  margin: 0;
}

@media (max-width: 860px) {
  .steps {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .steps {
    grid-template-columns: 1fr;
  }
}
</style>
