<template>
  <div>
    <div class="head no-print">
      <div>
        <p class="eyebrow">Livrable</p>
        <h1 class="page-title">Rapport de sécurité</h1>
        <p class="page-sub">Synthèse complète, prête à présenter ou imprimer.</p>
      </div>
      <button class="btn btn-primary" @click="print">Imprimer / PDF</button>
    </div>

    <div v-if="!company || !risk.result" class="empty">Chargement du rapport…</div>

    <article v-else class="report card">
      <header class="report-head">
        <h2>{{ company.nom }}</h2>
        <span class="badge" :class="`badge-${risk.result.niveau}`">
          Risque {{ niveauLabel(risk.result.niveau) }} · {{ risk.result.score }}/100
        </span>
      </header>

      <!-- 1. Présentation -->
      <section>
        <h3>1. Présentation de l'entreprise</h3>
        <p>
          {{ company.nom }} est une entreprise du secteur « {{ company.secteur }} »
          comptant {{ company.nb_employes }} employés. Son système d'information repose sur
          {{ company.nb_serveurs }} serveurs et {{ company.nb_postes }} postes clients.
        </p>
        <p v-if="services.length">
          Services exposés sur Internet : {{ services.join(', ') }}.
        </p>
      </section>

      <!-- 2. Inventaire -->
      <section>
        <h3>2. Inventaire des actifs ({{ assets.items.length }})</h3>
        <table>
          <thead>
            <tr><th>Actif</th><th>Type</th><th>Exposition</th></tr>
          </thead>
          <tbody>
            <tr v-for="a in assets.items" :key="a.id">
              <td>{{ a.nom }}</td>
              <td>{{ assetTypeLabel(a.type) }}</td>
              <td>{{ a.expose_internet ? 'Internet' : 'Interne' }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- 3. Vulnérabilités -->
      <section>
        <h3>3. Vulnérabilités détectées ({{ vulns.items.length }})</h3>
        <table>
          <thead>
            <tr><th>Vulnérabilité</th><th>Actif</th><th>Criticité</th></tr>
          </thead>
          <tbody>
            <tr v-for="v in vulns.items" :key="v.id">
              <td>{{ v.titre }}</td>
              <td>{{ v.asset_nom }}</td>
              <td><span class="badge" :class="`badge-${v.criticite}`">{{ criticiteLabel(v.criticite) }}</span></td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- 4. Niveau de risque -->
      <section>
        <h3>4. Niveau de risque</h3>
        <p>
          Le score global est de <strong class="mono">{{ risk.result.score }}/100</strong>,
          soit un niveau de risque <strong>{{ niveauLabel(risk.result.niveau) }}</strong>.
          {{ vulns.items.length }} vulnérabilités réparties sur {{ assets.items.length }} actifs,
          dont {{ risk.result.details.nb_actifs_exposes }} exposés sur Internet.
        </p>
      </section>

      <!-- 5. Recommandations -->
      <section>
        <h3>5. Recommandations de sécurité</h3>
        <ul>
          <li v-for="(r, i) in risk.result.recommandations" :key="i">{{ r }}</li>
        </ul>
      </section>
    </article>
  </div>
</template>

<script setup>
const companyStore = useCompanyStore();
const assets = useAssetsStore();
const vulns = useVulnStore();
const risk = useRiskStore();
const { company } = storeToRefs(companyStore);

const services = computed(() => {
  const raw = company.value?.services_exposes;
  if (Array.isArray(raw)) return raw;
  try {
    return JSON.parse(raw || '[]');
  } catch {
    return [];
  }
});

function print() {
  window.print();
}

onMounted(async () => {
  await Promise.all([companyStore.fetch(), assets.fetch(), vulns.fetch()]);
  await risk.calculate();
});
</script>

<style scoped>
.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}

.head .page-sub {
  margin-bottom: 0;
}

.report {
  margin-top: 16px;
}

.report-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 8px;
}

.report-head h2 {
  margin: 0;
}

.report section {
  margin-top: 24px;
}

.report h3 {
  font-size: 17px;
  margin-bottom: 10px;
}

.report ul {
  margin: 0;
  padding-left: 20px;
}

.report li {
  margin-bottom: 8px;
}

@media print {
  .no-print {
    display: none;
  }
  .report {
    border: none;
    background: #fff;
    color: #000;
  }
}
</style>
