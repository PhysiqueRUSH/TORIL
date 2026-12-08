# TORIL — Les guerres d’allégeance : point de reprise
Dernière vérification : 8 décembre 2026. Version du jeu : **V0.6.46** (Blocus de Luskan).
Dépôt : https://github.com/PhysiqueRUSH/TORIL ; branche main ; jeu : https://physiquerush.github.io/TORIL/.
Dernier HEAD vérifié avant l’enregistrement de Vestress : `5aa2ffb05db541ab419158892e359e849d80212c` ; déploiement de la nouvelle version et affichage téléphone à vérifier. L’affichage des nouveaux portraits sur le téléphone n’a pas été confirmé.

## État
312 cartes, 31 factions ; 41 communes dans le catalogue V0.6.46. 17 portraits présents et référencés (lot 1 de 10 + 7 historiques). 8 portraits validés en attente d’intégration (Artus Cimber, Olive Ruskettle, Thwip Ironbottom, Amarith Coppervein, Rethnor, Rool, Khaspere Drylund, Vestress) ; 287 autres à traiter ou vérifier. Ne pas compter les planches et essais rejetés. Lot 1 terminé artistiquement, neuf fichiers intégrés, Ono Sabero conservé. Aucune régénération des portraits validés sans demande.

## Où lire les sources
- `TORIL_REGISTRE_PERSONNAGES.json` : registre intégral 312, socles et propositions d’origine, corrections des personnages traités, rareté/stats/prix V0.6.43 ; pour Rethnor utiliser jeu_v0646, pour Rool jeu_v0645 (les précédents restent historiques). Pour talents, effets, bonus, équipement et moteur, lire le catalogue vivant `index.html` (section `const DATA`) ; instantané : https://github.com/PhysiqueRUSH/TORIL/blob/ba6cd2cb0cc94e37395cfe74d0e032820d93e0fd/index.html. Vérifier le HEAD avant toute action.
- `TORIL_CHARTE_ARTISTIQUE.md` : consignes obligatoires.
- `TORIL_REGISTRE_PORTRAITS.json` : suivi de tous les ID, noms, chemins, état, version validée et empreintes des fichiers présents.
- `TORIL_JOURNAL_DECISIONS.md` : décisions et corrections, en distinguant propositions et validations.

## Refonte économique validée — V0.7.0 à développer
L’utilisateur a validé toutes les propositions de La lampe de Malaaq : rareté indépendante de puissance, reclassement global, prime de prestige, poudre de saphir gagnée sur KO IA, invocation sans doublon, nouveaux prix, suppression et remboursement des équipements, adaptation IA et collection initiale. Voir `docs/propositions/REFONTE_RARETES_PRIX_312.md` et journal. Ajouter dans Paramètres « Recommencer une partie » : effacer progression, cartes et ressources après confirmation et recréer la collection initiale, sans effacer les préférences. Ne pas réinitialiser une sauvegarde existante sans action explicite du joueur. Équilibrage inter-factions : principes généraux validés (indice indépendant, aucune limite de rareté, tests mono/bifaction et par progression, cible indicative 47–53 %). L’utilisateur insiste sur la puissance canonique des princes Tanthul ; ne pas forcer une répartition uniforme des indices ni affaiblir artificiellement les princes. Étudier des talents exigeants en énergie et des bonus collectifs conditionnels pour un équilibrage asymétrique, à valider et tester sans équipement avant calibration finale. Les propositions sont validées dans leur principe et leurs valeurs initiales, pas encore intégrées ; V0.6.46 reste en jeu. Huit cartes supplémentaires à documenter pour atteindre 320. Les portraits validés restent intacts.

## Audit d’équilibrage — réalisé, arbitrage en attente
Rapport : `docs/tests/AUDIT_EQUILIBRAGE_V0646_SANS_EQUIPEMENT.md`. 16 740 parties retenues / 64 542 duels / 1 987 353 évaluations tactiques de duels ; 31 factions, 465 confrontations, agents symétriques (pas IA native complète), EQ neutralisés. Première campagne de 11 160 parties écartée pour biais d’engagement. Shadovars 63,75 % en tactique mono, Loup Gris 70,21 %, Se’Sehen 29,79 %. Cible 47–53 % atteinte par 6 factions. Priorité : revoir les synergies et bonus, préserver la puissance canonique des princes, mesurer l’IA réelle et les KO avant l’économie finale. Aucune modification du code ; attendre validation des pistes de rééquilibrage. La refonte V0.7.0 et le lot d’images sont toujours en attente d’intégration.

## Prochaine étape
Lot 2 en cours : 7/10 communes validées, plus Rethnor épique validé hors liste (8 nouveaux portraits au total). Ordre proposé pour les personnages suivants :
1. 01-07 — Artus Cimber (Ménestrels) — VALIDÉ, original archivé, à intégrer
2. 01-09 — Olive Ruskettle (Ménestrels) — VALIDÉE, original archivé, à intégrer
3. 01-10 — Thwip Ironbottom (Ménestrels, remplace Finder) — VALIDÉ, original archivé, substitution et intégration à effectuer
4. 02-10 — Amarith Coppervein (Enclave d'Émeraude) — VALIDÉE, original archivé, à intégrer
5. 04-06 — Rool (Société du Kraken, désormais commun ; remplace Rethnor dans ce lot) — VALIDÉ, original archivé, à intégrer
6. 04-08 — Khaspere Drylund (Société du Kraken) — VALIDÉ, original archivé, à intégrer
7. 04-10 — Vestress (Société du Kraken) — VALIDÉE, original archivé, à intégrer
8. 05-08 — Escanor Tanthul (Shadovars)
9. 05-09 — Yder Tanthul (Shadovars)
10. 07-04 — Gaelan Bayle (Voleurs de l'Ombre)

Prochain personnage : Escanor Tanthul (05-08), analyse et direction artistique « La vengeance de Néthéril » validées, portrait non créé ; conserver la dynastie Tanthul et discuter de l’équilibrage des raretés avant tout changement ; Vestress (04-10) validée ; Khaspere Drylund (04-08) validé ; Rool (04-06) validé ; Rethnor (04-05) désormais épique, portrait validé hors liste, original archivé. Blocus de Luskan validé et intégré en V0.6.46 ; ancien échange de pouvoir supprimé. Faire une recherche documentaire individuelle, décrire la direction artistique, créer le portrait si demandé/autorisé. Artus, Olive, Thwip, Amarith, Rethnor, Rool, Drylund et Vestress : originaux PNG archivés dans la bibliothèque TORIL/Portraits valides/Lot 02 ; conserver les versions exactes, convertir en WebP 504 × 768 en fin de lot. À l’intégration du lot 2, remplacer Finder par Thwip dans index.html au même ID, appliquer les statistiques proposées 4/3 et le talent Ressort de récupération après tests, revoir les équipements et la divinité sans inventer d’affiliation religieuse. Le catalogue vivant conserve encore Finder et ses anciennes statistiques. Corriger la biographie d’Amarith au féminin et décrire la ménagerie canonique ; sa nouvelle capacité Corrosion chitineuse reste une proposition à confirmer et tester. La promotion de Vestress et le talent Tissage des âmes demeurent des propositions non validées ; conserver les mécaniques actuelles. Les essais multiportraits précédents ne sont pas validés. Les raretés du premier lot étaient mixtes ; ne pas reclasser les cartes pour correspondre à un lot.

## Reprise d’une conversation
Ouvrir une nouvelle conversation dans le projet ChatGPT TORIL. Lui faire lire ces cinq fichiers, puis vérifier le dépôt et les mises à jour récentes, sans modifier le jeu d’emblée. En cas de divergences : décisions explicitement validées les plus récentes pour l’art ; code actuel pour les mécaniques ; source officielle vérifiée pour le lore. Ne jamais prétendre avoir relu une conversation ou une source inaccessible. Mettre à jour les fichiers à chaque validation, et à la fin de chaque lot, conserver un point de reprise daté, une copie dans le projet et les fichiers validés dans GitHub. Le système est documentaire, pas une synchronisation automatique.

Message de reprise : « Reprends TORIL exactement au dernier point de continuité. Lis intégralement les cinq fichiers du dossier docs/continuite, compare au dépôt PhysiqueRUSH/TORIL et à son catalogue actuel. Respecte les validations, la charte et les sources. Ne régénère aucun portrait validé. Continue un personnage à la fois, en commençant par le prochain ID non validé. »
