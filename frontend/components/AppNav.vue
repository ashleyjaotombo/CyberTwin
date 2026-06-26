<template>
  <header class="nav">
    <NuxtLink to="/" class="brand">
      <span class="brand-mark">◇</span>
      <span class="brand-name">CyberTwin</span>
    </NuxtLink>
    <nav class="links">
      <NuxtLink to="/entreprise">Entreprise</NuxtLink>
      <NuxtLink to="/actifs">Actifs</NuxtLink>
      <NuxtLink to="/vulnerabilites">Vulnérabilités</NuxtLink>
      <NuxtLink to="/dashboard">Tableau de bord</NuxtLink>
      <NuxtLink to="/rapport">Rapport</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 16px 24px;
  border-bottom: 1px solid var(--border);
  background: rgba(14, 20, 32, 0.85);
  backdrop-filter: blur(8px);
  position: sticky;
  top: 0;
  z-index: 10;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 18px;
}

.brand-mark {
  color: var(--brand);
  font-size: 20px;
}

.links {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.links a {
  font-size: 14px;
  font-weight: 500;
  color: var(--muted);
  padding: 7px 12px;
  border-radius: var(--radius-sm);
  transition: color 0.15s, background 0.15s;
}

.links a:hover {
  color: var(--text);
  background: var(--surface-2);
}

.links a.router-link-active {
  color: var(--text);
  background: var(--brand-soft);
}
</style>
