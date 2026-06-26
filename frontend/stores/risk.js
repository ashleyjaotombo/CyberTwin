import { defineStore } from 'pinia';

export const useRiskStore = defineStore('risk', {
  state: () => ({
    result: null, // { score, niveau, details, recommandations }
    loading: false,
    error: null,
  }),
  actions: {
    async calculate() {
      this.loading = true;
      this.error = null;
      try {
        this.result = await useApi().post('/risk/calculate');
      } catch (e) {
        this.error = 'Impossible de calculer le risque';
      } finally {
        this.loading = false;
      }
    },
  },
});
