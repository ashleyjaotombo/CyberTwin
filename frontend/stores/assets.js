import { defineStore } from 'pinia';

export const useAssetsStore = defineStore('assets', {
  state: () => ({
    items: [],
    loading: false,
    error: null,
  }),
  getters: {
    count: (state) => state.items.length,
    // Répartition des actifs par type (pour le dashboard)
    parType: (state) => {
      const r = {};
      for (const a of state.items) r[a.type] = (r[a.type] || 0) + 1;
      return r;
    },
  },
  actions: {
    async fetch() {
      this.loading = true;
      this.error = null;
      try {
        this.items = await useApi().get('/assets');
      } catch (e) {
        this.error = 'Impossible de charger les actifs';
      } finally {
        this.loading = false;
      }
    },
    async create(payload) {
      this.error = null;
      try {
        const created = await useApi().post('/assets', payload);
        this.items.push(created);
        return true;
      } catch (e) {
        this.error = e?.data?.error || 'Erreur lors de la création';
        return false;
      }
    },
    async update(id, payload) {
      this.error = null;
      try {
        const updated = await useApi().put(`/assets/${id}`, payload);
        const i = this.items.findIndex((a) => a.id === id);
        if (i !== -1) this.items[i] = updated;
        return true;
      } catch (e) {
        this.error = e?.data?.error || 'Erreur lors de la modification';
        return false;
      }
    },
    async remove(id) {
      this.error = null;
      try {
        await useApi().del(`/assets/${id}`);
        this.items = this.items.filter((a) => a.id !== id);
        return true;
      } catch (e) {
        this.error = e?.data?.error || 'Erreur lors de la suppression';
        return false;
      }
    },
  },
});
