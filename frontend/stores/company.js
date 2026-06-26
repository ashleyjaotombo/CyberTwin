import { defineStore } from 'pinia';

export const useCompanyStore = defineStore('company', {
  state: () => ({
    company: null,
    loading: false,
    error: null,
  }),
  actions: {
    async fetch() {
      this.loading = true;
      this.error = null;
      try {
        this.company = await useApi().get('/company');
      } catch (e) {
        this.error = 'Impossible de charger l\'entreprise';
      } finally {
        this.loading = false;
      }
    },
    async update(payload) {
      this.error = null;
      try {
        this.company = await useApi().put('/company', payload);
        return true;
      } catch (e) {
        this.error = e?.data?.error || 'Erreur lors de la mise à jour';
        return false;
      }
    },
  },
});
