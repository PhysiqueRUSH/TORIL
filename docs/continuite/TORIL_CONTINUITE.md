# TORIL — Les guerres d’allégeance : point de reprise
Dernière vérification : 9 décembre 2026. **V0.7.1 — portraits, La lampe de Malaaq**.
Dépôt : https://github.com/PhysiqueRUSH/TORIL ; branche main ; jeu : https://physiquerush.github.io/TORIL/.
Commit de mise à jour du jeu : `0c70313cda12538135656d4571b8a8329ef21dff`. Déploiement Pages et affichage réel sur téléphone à confirmer.

## État
312 cartes, 31 factions ; 80 communes, 66 peu communes, 54 rares, 44 épiques, 36 légendaires, 32 mythiques. 28 portraits présents et associés aux cartes ; 284 à créer ou vérifier, aucun validé en attente. Ne jamais régénérer un portrait validé sans demande. Les 8 personnages supplémentaires pour arriver à 320 restent à documenter et valider ; deux factions n’ont que 9 cartes et ne peuvent pas encore constituer un deck mono de 10.

## Références
- `TORIL_REGISTRE_PERSONNAGES.json` : registre 312 ; `jeu_v070` et catalogue vivant `index.html` font foi pour la mécanique ; données historiques préservées.
- `TORIL_CHARTE_ARTISTIQUE.md` : consignes obligatoires.
- `TORIL_REGISTRE_PORTRAITS.json` : suivi des originaux validés, dimensions et empreintes des fichiers intégrés.
- `TORIL_JOURNAL_DECISIONS.md` : décisions datées.
- `docs/tests/CATALOGUE_V070_FINAL.json` : catalogue appliqué, coefficients de poudre et contrôle de 1 860 parties. `docs/tests/EXPERIMENT_V070_11.json` et validations associées : base des ajustements. `docs/propositions/REFONTE_RARETES_PRIX_312.md` : reclassement initial.

## V0.7.0 installée
Rareté indépendante du combat ; tarifs et primes fondés sur l’efficacité indicative (statistiques et résultats de simulation avec lissage) ; 4 personnages de faction de départ choisis dans un spectre de puissance sans condition de rareté, hors leader si suffisamment d’autres cartes, 16 autres compagnons. IA sélectionne sur efficacité et non rareté pour Expert, tirage aléatoire sur deux factions pour Facile et Normal. Plus aucun équipement, inventaire ni effet : remboursement des objets connus possédés (une fois par objet, prix historiques), sauvegarde locale conservée, pas de réinitialisation automatique. Paramètres : recommencer après confirmation, préférences préservées. Thwip remplace Finder au même ID 01-10, 4/3, récupération 1 énergie en défaite ; Amarith bio corrigée, Vestress bio enrichie.
Récompenses de base : 15/40/100/150 PO, +50 victoire sans PV perdus, primes de prestige sur victoire (×1 présence ou ×3 duel gagné, rendement 25 % au-delà de 450), multiplicateurs 1/1,3/1,6. Poudre de saphir (centièmes) uniquement sur KO IA victorieux : 1 × difficulté (1/2,1/2,4) × moyenne des coefficients de la main initiale, coefficients de faction lissés issus du candidat 11. Lampe de Malaaq : 12/30/60/100 PS, rareté pondérée, aucun doublon, probabilities affichées recalculées ; désactivation d’un rituel si plus aucune rareté suffisamment basse n’est disponible. Aucun nouveau système d’équipement.
Équilibrage : candidat 11 avec compromis voile shadovar (−2 ATQ si réponse et mise adverse ≥3), princes renforcés et diversité conservée. Candidat 11 sur 7 440 parties de calibration : 22/31 dans 47–53 %, 29/31 dans 45–55 %, écart moyen 2,55 points. Contrôle final 1 860 parties / 7 035 duels, échantillon de 120 par faction, des écarts résiduels (notamment Eldreth et Extaminos) restent ; ne pas prétendre optimum ou équilibre parfait. Indice par carte et économie provisoires à réviser selon l’expérience réelle. Vérification syntaxe JS, pages en DOM simulé, starter 31 factions, migration équipement sans double remboursement, probabilités et blocage invocations bon marché en fin de collection, gains PS. Aucun test visuel réel du navigateur ou téléphone. Les 8 portraits du lot 2 sont intégrés (Artus, Olive, Thwip, Amarith, Rethnor, Rool, Drylund, Vestress), sans modifier les originaux. Les 25 WebP sont verticaux : 17 en 504 × 768 et 8 historiques en 1024 × 1536 environ ; affichage 21:32 et image contenue pour éviter les coupes, cache PWA v0700.

## V0.7.1 — installation artistique
Les 11 portraits du lot 2 sont intégrés (Artus à Gaelan), dont 3 ajouts : Escanor, Yder, Gaelan. Nim, Pell et Brassons remplacés par leurs corrections validées. Les six fichiers WebP 504 × 768 qualité 90 ont été contrôlés visuellement en local, SHA Git, correspondances et cache PWA vérifiés. 28 portraits intégrés, 284 restants. Cache `toril-pwa-v0701-portraits`. Aucun changement des mécaniques, ni des autres portraits. Déploiement Pages et affichage réel sur téléphone à confirmer. Pack ZIP de 14 portraits (lot 2 + 3 corrections) livré ; cinq WebP du lot déjà intégré sont des conversions locales du même original validé et diffèrent en empreinte des fichiers GitHub, laissés inchangés.

## Prochaine étape
Déterminer et valider le prochain lot de portraits. Ne pas régénérer les 28 portraits intégrés. Priorité au jeu réel, puis ajustements ciblés d’équilibrage si nécessaire. Les huit nouveaux personnages restent à documenter et valider.

## Reprise
Lire les cinq références et le catalogue actuel, vérifier le HEAD et la version de jeu ; sources officielles d’abord, respect des validations et des originaux, continuité et registre actualisés à chaque décision.
