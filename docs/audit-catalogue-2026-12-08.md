# Audit catalogue — 2026-12-08

Snapshot du blob index.html `505a4935ce6e05dd6b93b853a5e3f5a084ec3d9e`.

```json
{
  "blob": "505a4935ce6e05dd6b93b853a5e3f5a084ec3d9e",
  "factions": 30,
  "cards": 300,
  "counts": {
    "Mythique": 30,
    "Légendaire": 36,
    "Rare": 54,
    "Commun": 76,
    "Peu commun": 62,
    "Épique": 42
  },
  "issues": [
    [
      "Ménestrels",
      12
    ],
    [
      "Maison Se'Sehen",
      9
    ],
    [
      "Maison Extaminos",
      9
    ]
  ],
  "duplicateIds": 0,
  "najara": [
    [
      "15-01",
      "Terpenzi",
      "C",
      6,
      6,
      "Mythique"
    ],
    [
      "15-02",
      "Ebarnaje",
      "C",
      6,
      5,
      "Légendaire"
    ],
    [
      "15-03",
      "Ssenstyr Sresshin",
      "C",
      5,
      6,
      "Légendaire"
    ],
    [
      "15-04",
      "Roi Amiskal",
      "C",
      5,
      5,
      "Épique"
    ],
    [
      "15-05",
      "Ithkyxan",
      "C",
      6,
      4,
      "Épique"
    ],
    [
      "15-06",
      "L’un des Sept",
      "A",
      5,
      4,
      "Rare"
    ],
    [
      "15-07",
      "Garde spirituel royal",
      "A",
      4,
      5,
      "Rare"
    ],
    [
      "15-08",
      "Yuan-tillithid de Ss’zuraass’nee",
      "A",
      5,
      3,
      "Peu commun"
    ],
    [
      "15-09",
      "Prêtresse ophidienne",
      "A",
      3,
      5,
      "Peu commun"
    ],
    [
      "15-10",
      "Helskar le Sournois",
      "C",
      4,
      3,
      "Commun"
    ]
  ]
}
```

Contrôles structurels exécutés sur le JSON réel du catalogue. Les écarts ne sont pas corrigés automatiquement afin de préserver les collections et les ajouts validés. Les statuts sont ceux du catalogue, non une validation documentaire indépendante.

## Régression anatomique à prévenir

Les identifiants 15-xx désignent désormais Najara : ne pas réutiliser sans contrôle les profils Ba'etith. Terpenzi (15-01) est décrit comme mort-vivant ; le test actuel de living doit exclure cette carte. Ebarnaje, les nagas 15-06, 15-07, 17-05 et 24-07 nécessitent des profils sans membres humanoïdes. Les objets de cou restent soumis à une adaptation morphologique. Références à vérifier : Serpent Kingdoms (2004), Monster Manual 3.5 (2003), SRD Magic Item Basics. Aucun portrait ni test navigateur effectué.
