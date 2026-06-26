<template>
  <div>
    <div class="head">
      <div>
        <p class="eyebrow">Inventaire</p>
        <h1 class="page-title">Actifs</h1>
        <p class="page-sub">Les éléments du parc informatique à protéger.</p>
      </div>
      <button class="btn btn-primary" @click="openCreate">+ Ajouter un actif</button>
    </div>

    <div v-if="store.error" class="alert">{{ store.error }}</div>

    <!-- Formulaire ajout / modification -->
    <div v-if="showForm" class="card form-card">
      <h2>{{ form.id ? 'Modifier l\'actif' : 'Nouvel actif' }}</h2>
      <div class="form-grid">
        <div class="field">
          <label>Nom</label>
          <input v-model="form.nom" placeholder="Ex : Serveur boutique en ligne" />
        </div>
        <div class="field">
          <label>Type</label>
          <select v-model="form.type">
            <option v-for="t in ASSET_TYPES" :key="t.value" :value="t.value">{{ t.label }}</option>
          </select>
        </div>
        <div class="field full">
          <label>Description</label>
          <input v-model="form.description" placeholder="Optionnel" />
        </div>
        <div class="field checkbox full">
          <label class="check">
            <input type="checkbox" v-model="form.expose_internet" />
            Exposé sur Internet
          </label>
        </div>
      </div>
      <div class="actions">
        <button class="btn btn-primary" @click="submit">{{ form.id ? 'Enregistrer' : 'Ajouter' }}</button>
        <button class="btn" @click="closeForm">Annuler</button>
      </div>
    </div>

    <!-- Liste -->
    <div v-if="store.loading" class="empty">Chargement…</div>
    <div v-else-if="store.items.length === 0" class="empty">
      Aucun actif pour l'instant. Ajoute le premier élément du parc.
    </div>
    <div v-else class="card">
      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Type</th>
            <th>Exposition</th>
            <th>Description</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="a in store.items" :key="a.id">
            <td>{{ a.nom }}</td>
            <td><span class="badge">{{ assetTypeLabel(a.type) }}</span></td>
            <td>
              <span v-if="a.expose_internet" class="badge badge-eleve">Internet</span>
              <span v-else class="badge badge-faible">Interne</span>
            </td>
            <td class="desc">{{ a.description || '—' }}</td>
            <td class="row-actions">
              <button class="btn btn-sm" @click="openEdit(a)">Modifier</button>
              <button class="btn btn-sm btn-danger" @click="remove(a)">Suppr.</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
const store = useAssetsStore();

const showForm = ref(false);
const form = reactive({ id: null, nom: '', type: 'serveur_web', description: '', expose_internet: false });

function reset() {
  form.id = null;
  form.nom = '';
  form.type = 'serveur_web';
  form.description = '';
  form.expose_internet = false;
}

function openCreate() {
  reset();
  showForm.value = true;
}

function openEdit(a) {
  form.id = a.id;
  form.nom = a.nom;
  form.type = a.type;
  form.description = a.description || '';
  form.expose_internet = !!a.expose_internet;
  showForm.value = true;
}

function closeForm() {
  showForm.value = false;
}

async function submit() {
  const payload = {
    nom: form.nom,
    type: form.type,
    description: form.description,
    expose_internet: form.expose_internet,
  };
  const ok = form.id ? await store.update(form.id, payload) : await store.create(payload);
  if (ok) showForm.value = false;
}

async function remove(a) {
  if (confirm(`Supprimer l'actif "${a.nom}" et ses vulnérabilités ?`)) {
    await store.remove(a.id);
  }
}

onMounted(() => store.fetch());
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

.check {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text);
  cursor: pointer;
}

.check input {
  width: auto;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.desc {
  color: var(--muted);
  font-size: 13px;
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
