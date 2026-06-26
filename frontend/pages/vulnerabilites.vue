<template>
  <div>
    <div class="head">
      <div>
        <p class="eyebrow">Failles</p>
        <h1 class="page-title">Vulnérabilités</h1>
        <p class="page-sub">Les faiblesses identifiées sur chaque actif et leur criticité.</p>
      </div>
      <button class="btn btn-primary" @click="openCreate" :disabled="assets.items.length === 0">
        + Ajouter une vulnérabilité
      </button>
    </div>

    <div v-if="store.error" class="alert">{{ store.error }}</div>
    <div v-if="assets.items.length === 0" class="alert">
      Ajoute d'abord au moins un actif avant de saisir des vulnérabilités.
    </div>

    <!-- Formulaire -->
    <div v-if="showForm" class="card form-card">
      <h2>{{ form.id ? 'Modifier' : 'Nouvelle vulnérabilité' }}</h2>
      <div class="form-grid">
        <div class="field">
          <label>Actif concerné</label>
          <select v-model.number="form.asset_id">
            <option v-for="a in assets.items" :key="a.id" :value="a.id">{{ a.nom }}</option>
          </select>
        </div>
        <div class="field">
          <label>Criticité</label>
          <select v-model="form.criticite">
            <option v-for="c in CRITICITES" :key="c.value" :value="c.value">{{ c.label }}</option>
          </select>
        </div>
        <div class="field">
          <label>Titre</label>
          <input v-model="form.titre" placeholder="Ex : WordPress non mis à jour" />
        </div>
        <div class="field">
          <label>Type</label>
          <input v-model="form.type" list="vuln-types" placeholder="Ex : Logiciel obsolète" />
          <datalist id="vuln-types">
            <option v-for="t in VULN_TYPES" :key="t" :value="t" />
          </datalist>
        </div>
        <div class="field full">
          <label>Description</label>
          <input v-model="form.description" placeholder="Optionnel" />
        </div>
      </div>
      <div class="actions">
        <button class="btn btn-primary" @click="submit">{{ form.id ? 'Enregistrer' : 'Ajouter' }}</button>
        <button class="btn" @click="showForm = false">Annuler</button>
      </div>
    </div>

    <!-- Liste -->
    <div v-if="store.loading" class="empty">Chargement…</div>
    <div v-else-if="store.items.length === 0" class="empty">Aucune vulnérabilité recensée.</div>
    <div v-else class="card">
      <table>
        <thead>
          <tr>
            <th>Vulnérabilité</th>
            <th>Actif</th>
            <th>Type</th>
            <th>Criticité</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="v in store.items" :key="v.id">
            <td>{{ v.titre }}</td>
            <td class="muted">{{ v.asset_nom }}</td>
            <td>{{ v.type }}</td>
            <td><span class="badge" :class="`badge-${v.criticite}`">{{ criticiteLabel(v.criticite) }}</span></td>
            <td class="row-actions">
              <button class="btn btn-sm" @click="openEdit(v)">Modifier</button>
              <button class="btn btn-sm btn-danger" @click="remove(v)">Suppr.</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
const store = useVulnStore();
const assets = useAssetsStore();

const showForm = ref(false);
const form = reactive({
  id: null,
  asset_id: null,
  titre: '',
  type: '',
  criticite: 'moyenne',
  description: '',
});

function reset() {
  form.id = null;
  form.asset_id = assets.items[0]?.id || null;
  form.titre = '';
  form.type = '';
  form.criticite = 'moyenne';
  form.description = '';
}

function openCreate() {
  reset();
  showForm.value = true;
}

function openEdit(v) {
  form.id = v.id;
  form.asset_id = v.asset_id;
  form.titre = v.titre;
  form.type = v.type;
  form.criticite = v.criticite;
  form.description = v.description || '';
  showForm.value = true;
}

async function submit() {
  const payload = {
    asset_id: form.asset_id,
    titre: form.titre,
    type: form.type,
    criticite: form.criticite,
    description: form.description,
  };
  const ok = form.id ? await store.update(form.id, payload) : await store.create(payload);
  if (ok) showForm.value = false;
}

async function remove(v) {
  if (confirm(`Supprimer la vulnérabilité "${v.titre}" ?`)) {
    await store.remove(v.id);
  }
}

onMounted(async () => {
  await assets.fetch();
  await store.fetch();
});
</script>

<style scoped>
.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.head .page-sub {
  margin-bottom: 0;
}

.form-card {
  margin: 16px 0 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 18px;
}

.field.full {
  grid-column: 1 / -1;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.muted {
  color: var(--muted);
}

.row-actions {
  display: flex;
  gap: 6px;
  justify-content: flex-end;
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
