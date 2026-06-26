<template>
  <div>
    <p class="eyebrow">Profil</p>
    <h1 class="page-title">Entreprise</h1>
    <p class="page-sub">Fiche descriptive et caractéristiques de l'entreprise.</p>

    <div v-if="store.error" class="alert">{{ store.error }}</div>

    <div v-if="store.loading" class="empty">Chargement…</div>

    <template v-else-if="company">
      <!-- Mode consultation -->
      <div v-if="!editing" class="card">
        <div class="head">
          <div>
            <h2>{{ company.nom }}</h2>
            <p class="page-sub" style="margin:0">{{ company.secteur }}</p>
          </div>
          <button class="btn" @click="startEdit">Modifier</button>
        </div>

        <div class="facts">
          <div class="fact">
            <span class="fact-label">Employés</span>
            <span class="fact-val mono">{{ company.nb_employes }}</span>
          </div>
          <div class="fact">
            <span class="fact-label">Serveurs</span>
            <span class="fact-val mono">{{ company.nb_serveurs }}</span>
          </div>
          <div class="fact">
            <span class="fact-label">Postes clients</span>
            <span class="fact-val mono">{{ company.nb_postes }}</span>
          </div>
        </div>

        <div class="services">
          <span class="fact-label">Services exposés sur Internet</span>
          <div class="badges">
            <span v-for="s in services" :key="s" class="badge">{{ s }}</span>
            <span v-if="services.length === 0" class="muted">Aucun</span>
          </div>
        </div>
      </div>

      <!-- Mode édition -->
      <div v-else class="card">
        <h2>Modifier l'entreprise</h2>
        <div class="form-grid">
          <div class="field">
            <label>Nom de l'entreprise</label>
            <input v-model="form.nom" />
          </div>
          <div class="field">
            <label>Secteur d'activité</label>
            <input v-model="form.secteur" />
          </div>
          <div class="field">
            <label>Nombre d'employés</label>
            <input type="number" v-model.number="form.nb_employes" />
          </div>
          <div class="field">
            <label>Nombre de serveurs</label>
            <input type="number" v-model.number="form.nb_serveurs" />
          </div>
          <div class="field">
            <label>Nombre de postes clients</label>
            <input type="number" v-model.number="form.nb_postes" />
          </div>
          <div class="field">
            <label>Services exposés (séparés par des virgules)</label>
            <input v-model="form.servicesText" placeholder="Boutique e-commerce, Webmail, VPN" />
          </div>
        </div>
        <div class="actions">
          <button class="btn btn-primary" @click="save">Enregistrer</button>
          <button class="btn" @click="editing = false">Annuler</button>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
const store = useCompanyStore();
const { company } = storeToRefs(store);

const editing = ref(false);
const form = reactive({
  nom: '',
  secteur: '',
  nb_employes: 0,
  nb_serveurs: 0,
  nb_postes: 0,
  servicesText: '',
});

// services_exposes peut arriver en tableau (parsé par mysql2) ou en chaîne JSON
const services = computed(() => normaliseServices(company.value?.services_exposes));

function normaliseServices(raw) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

function startEdit() {
  form.nom = company.value.nom;
  form.secteur = company.value.secteur;
  form.nb_employes = company.value.nb_employes;
  form.nb_serveurs = company.value.nb_serveurs;
  form.nb_postes = company.value.nb_postes;
  form.servicesText = services.value.join(', ');
  editing.value = true;
}

async function save() {
  const payload = {
    nom: form.nom,
    secteur: form.secteur,
    nb_employes: form.nb_employes,
    nb_serveurs: form.nb_serveurs,
    nb_postes: form.nb_postes,
    services_exposes: form.servicesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  };
  const ok = await store.update(payload);
  if (ok) editing.value = false;
}

onMounted(() => store.fetch());
</script>

<style scoped>
.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;
}

.head h2 {
  margin-bottom: 2px;
}

.facts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.fact {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 16px;
}

.fact-label {
  display: block;
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 6px;
}

.fact-val {
  font-size: 26px;
  font-weight: 700;
}

.services .badges {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 10px;
}

.muted {
  color: var(--muted);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0 18px;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

@media (max-width: 600px) {
  .facts,
  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
