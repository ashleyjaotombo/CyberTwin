// Libellés lisibles pour les valeurs techniques stockées en base.

export const ASSET_TYPES = [
  { value: 'serveur_web', label: 'Serveur Web' },
  { value: 'base_de_donnees', label: 'Base de données' },
  { value: 'poste_utilisateur', label: 'Poste utilisateur' },
  { value: 'routeur', label: 'Routeur' },
  { value: 'pare_feu', label: 'Pare-feu' },
  { value: 'application_metier', label: 'Application métier' },
];

export const CRITICITES = [
  { value: 'faible', label: 'Faible' },
  { value: 'moyenne', label: 'Moyenne' },
  { value: 'elevee', label: 'Élevée' },
  { value: 'critique', label: 'Critique' },
];

export const VULN_TYPES = [
  'Logiciel obsolète',
  'Mot de passe faible',
  'Port exposé',
  'Absence de sauvegarde',
];

export function assetTypeLabel(value) {
  return ASSET_TYPES.find((t) => t.value === value)?.label || value;
}

export function criticiteLabel(value) {
  return CRITICITES.find((c) => c.value === value)?.label || value;
}

export function niveauLabel(value) {
  return { faible: 'Faible', moyen: 'Moyen', eleve: 'Élevé' }[value] || value;
}
