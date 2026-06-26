// Petit wrapper autour de $fetch (basé sur la Fetch API) pour centraliser
// l'URL de l'API et la gestion des appels REST.
export const useApi = () => {
  const base = useRuntimeConfig().public.apiBase;

  return {
    get: (path) => $fetch(`${base}${path}`),
    post: (path, body) => $fetch(`${base}${path}`, { method: 'POST', body }),
    put: (path, body) => $fetch(`${base}${path}`, { method: 'PUT', body }),
    del: (path) => $fetch(`${base}${path}`, { method: 'DELETE' }),
  };
};
