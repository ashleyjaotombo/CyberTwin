// Moteur d'analyse du risque cyber

// Poids par criticité de vulnérabilité
const POIDS_CRITICITE = {
  faible: 1,
  moyenne: 2,
  elevee: 4,
  critique: 8,
};

// Un actif exposé sur Internet amplifie l'impact de ses vulnérabilités
const FACTEUR_EXPOSITION = 2;

export function calculateRisk(company, assets, vulns) {
  const assetById = new Map(assets.map((a) => [a.id, a]));

  // 1) Score brut = somme des vulnérabilités pondérées par criticité et exposition
  let scoreBrut = 0;
  for (const v of vulns) {
    const asset = assetById.get(v.asset_id);
    const poids = POIDS_CRITICITE[v.criticite] ?? 2;
    const facteur = asset && asset.expose_internet ? FACTEUR_EXPOSITION : 1;
    scoreBrut += poids * facteur;
  }

  // 2) Plus l'entreprise expose de services, plus le risque monte
  const nbServicesExposes = Array.isArray(company.services_exposes)
    ? company.services_exposes.length
    : 0;
  scoreBrut += nbServicesExposes * 2;

  // 3) Normalisation sur 100
  // On définit une référence maximale qui correspond au score maximale que puisse avoir l'entreprise 
  // (toutes les vulnérabilités à "Critique" et tous les actifs exposés à Internet)
  // Réf = (nb actifs * 8) + (nb services exposés * 2), avec un plancher pour éviter /0.
  const reference = Math.max(assets.length * 8 + nbServicesExposes * 2, 10);
  const score = Math.min(100, Math.round((scoreBrut / reference) * 100));

  // 4) Niveau
  let niveau = 'faible';
  if (score >= 66) niveau = 'eleve';
  else if (score >= 33) niveau = 'moyen';

  return {
    score,
    niveau, // faible | moyen | eleve
    details: {
      nb_actifs: assets.length,
      nb_vulnerabilites: vulns.length,
      nb_actifs_exposes: assets.filter((a) => a.expose_internet).length,
      nb_services_exposes: nbServicesExposes,
      repartition_criticite: compterParCriticite(vulns),
    },
    recommandations: genererRecommandations(vulns, assets),
  };
}

function compterParCriticite(vulns) {
  const r = { faible: 0, moyenne: 0, elevee: 0, critique: 0 };
  for (const v of vulns) if (r[v.criticite] !== undefined) r[v.criticite] += 1;
  return r;
}

// Recommandations générées selon les types de vulnérabilités présents
const REGLES_RECO = {
  'Logiciel obsolète':
    'Mettre en place une politique de mises à jour régulières (OS, applications, firmwares).',
  'Mot de passe faible':
    'Imposer une politique de mots de passe forts et activer l\'authentification à deux facteurs (2FA).',
  'Port exposé':
    'Fermer les ports inutiles et restreindre l\'accès aux services exposés par filtrage IP / VPN.',
  'Absence de sauvegarde':
    'Mettre en place des sauvegardes automatiques chiffrées et tester régulièrement leur restauration.',
};

function genererRecommandations(vulns, assets) {
  const reco = new Set();

  // Reco basées sur les types de vulnérabilités rencontrés
  for (const v of vulns) {
    if (REGLES_RECO[v.type]) reco.add(REGLES_RECO[v.type]);
  }

  // Reco basées sur l'exposition
  const exposesSansVuln = assets.filter((a) => a.expose_internet);
  if (exposesSansVuln.length > 0) {
    reco.add(
      'Placer les actifs exposés sur Internet derrière un pare-feu applicatif (WAF) et superviser leurs accès.'
    );
  }

  // Reco par défaut si tout va bien
  if (reco.size === 0) {
    reco.add('Maintenir la veille de sécurité et auditer régulièrement le parc.');
  }

  return [...reco];
}

export { POIDS_CRITICITE };
