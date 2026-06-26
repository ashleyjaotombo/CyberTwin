import { defineStore } from 'pinia';

export const useVulnStore = defineStore('vulnerabilities', {
  state: () => ({
    items: [],
    loading: false,
    error: null,
  }),
  getters: {
    count: (state) => state.items.length,
    // Répartition par criticité (pour le dashboard)
    parCriticite: (state) => {
      const r = { faible: 0, moyenne: 0, elevee: 0, critique: 0 };
      for (const v of state.items) if (r[v.criticite] !== undefined) r[v.criticite] += 1;
      return r;
    },
  },
  actions: {
    async fetch() {
      this.loading = true;
      this.error = null;
      try {
        this.items = await useApi().get('/vulnerabilities');
      } catch (e) {
        this.error = 'Impossible de charger les vulnérabilités';
      } finally {
        this.loading = false;
      }
    },
    async create(payload) {
      this.error = null;
      try {
        await useApi().post('/vulnerabilities', payload);
        await this.fetch(); // recharge pour récupérer le nom de l'actif joint
        return true;
      } catch (e) {
        this.error = e?.data?.error || 'Erreur lors de la création';
        return false;
      }
    },
    async update(id, payload) {
      this.error = null;
      try {
        await useApi().put(`/vulnerabilities/${id}`, payload);
        await this.fetch();
        return true;
      } catch (e) {
        this.error = e?.data?.error || 'Erreur lors de la modification';
        return false;
      }
    },
    async remove(id) {
      this.error = null;
      try {
        await useApi().del(`/vulnerabilities/${id}`);
        this.items = this.items.filter((v) => v.id !== id);
        return true;
      } catch (e) {
        this.error = e?.data?.error || 'Erreur lors de la suppression';
        return false;
      }
    },
  },
});
