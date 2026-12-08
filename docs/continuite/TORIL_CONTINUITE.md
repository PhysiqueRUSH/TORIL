# TORIL — Les guerres d’allégeance : point de reprise
Dernière vérification : 8 décembre 2026. Version du jeu : **V0.6.45** (rééquilibrage Kraken, talent unique de Rethnor).
Dépôt : https://github.com/PhysiqueRUSH/TORIL ; branche main ; jeu : https://physiquerush.github.io/TORIL/.
Dernier HEAD avant cette mise à jour : `03bca204f978e5700e0b89648dc10fe363b0dd15` ; déploiement de la nouvelle version et affichage téléphone à vérifier. L’affichage des nouveaux portraits sur le téléphone n’a pas été confirmé.

## État
312 cartes, 31 factions ; 41 communes dans le catalogue V0.6.45. 17 portraits présents et référencés (lot 1 de 10 + 7 historiques). 5 portraits validés en attente d’intégration (Artus Cimber, Olive Ruskettle, Thwip Ironbottom, Amarith Coppervein, Rethnor) ; 290 autres à traiter ou vérifier. Ne pas compter les planches et essais rejetés. Lot 1 terminé artistiquement, neuf fichiers intégrés, Ono Sabero conservé. Aucune régénération des portraits validés sans demande.

## Où lire les sources
- `TORIL_REGISTRE_PERSONNAGES.json` : registre intégral 312, socles et propositions d’origine, corrections des personnages traités, rareté/stats/prix V0.6.43 ; pour Rethnor et Rool, utiliser les champs jeu_v0645 (les précédents restent historiques). Pour talents, effets, bonus, équipement et moteur, lire le catalogue vivant `index.html` (section `const DATA`) ; instantané : https://github.com/PhysiqueRUSH/TORIL/blob/ba6cd2cb0cc94e37395cfe74d0e032820d93e0fd/index.html. Vérifier le HEAD avant toute action.
- `TORIL_CHARTE_ARTISTIQUE.md` : consignes obligatoires.
- `TORIL_REGISTRE_PORTRAITS.json` : suivi de tous les ID, noms, chemins, état, version validée et empreintes des fichiers présents.
- `TORIL_JOURNAL_DECISIONS.md` : décisions et corrections, en distinguant propositions et validations.

## Prochaine étape
Lot 2 en cours : 4/10 communes validées, plus Rethnor épique validé hors liste (5 nouveaux portraits au total). Ordre proposé pour les personnages suivants :
1. 01-07 — Artus Cimber (Ménestrels) — VALIDÉ, original archivé, à intégrer
2. 01-09 — Olive Ruskettle (Ménestrels) — VALIDÉE, original archivé, à intégrer
3. 01-10 — Thwip Ironbottom (Ménestrels, remplace Finder) — VALIDÉ, original archivé, substitution et intégration à effectuer
4. 02-10 — Amarith Coppervein (Enclave d'Émeraude) — VALIDÉE, original archivé, à intégrer
5. 04-06 — Rool (Société du Kraken, désormais commun ; remplace Rethnor dans ce lot)
6. 04-08 — Khaspere Drylund (Société du Kraken)
7. 04-10 — Vestress (Société du Kraken)
8. 05-08 — Escanor Tanthul (Shadovars)
9. 05-09 — Yder Tanthul (Shadovars)
10. 07-04 — Gaelan Bayle (Voleurs de l'Ombre)

Prochain personnage : Rool (04-06), pour respecter le lot des communes ; Rethnor (04-05) désormais épique, portrait validé hors liste, original archivé. Son échange de pouvoir V0.6.45 est rejeté ; proposition Blocus de Luskan (premier duel : imposer une carte adverse encore disponible au dernier duel), à confirmer avant modification du moteur. Faire une recherche documentaire individuelle, décrire la direction artistique, créer le portrait si demandé/autorisé. Artus, Olive, Thwip, Amarith et Rethnor : originaux PNG archivés dans la bibliothèque TORIL/Portraits valides/Lot 02 ; conserver les versions exactes, convertir en WebP 504 × 768 en fin de lot. À l’intégration du lot 2, remplacer Finder par Thwip dans index.html au même ID, appliquer les statistiques proposées 4/3 et le talent Ressort de récupération après tests, revoir les équipements et la divinité sans inventer d’affiliation religieuse. Le catalogue vivant conserve encore Finder et ses anciennes statistiques. Corriger la biographie d’Amarith au féminin et décrire la ménagerie canonique ; sa nouvelle capacité Corrosion chitineuse reste une proposition à confirmer et tester. Les essais multiportraits précédents ne sont pas validés. Les raretés du premier lot étaient mixtes ; ne pas reclasser les cartes pour correspondre à un lot.

## Reprise d’une conversation
Ouvrir une nouvelle conversation dans le projet ChatGPT TORIL. Lui faire lire ces cinq fichiers, puis vérifier le dépôt et les mises à jour récentes, sans modifier le jeu d’emblée. En cas de divergences : décisions explicitement validées les plus récentes pour l’art ; code actuel pour les mécaniques ; source officielle vérifiée pour le lore. Ne jamais prétendre avoir relu une conversation ou une source inaccessible. Mettre à jour les fichiers à chaque validation, et à la fin de chaque lot, conserver un point de reprise daté, une copie dans le projet et les fichiers validés dans GitHub. Le système est documentaire, pas une synchronisation automatique.

Message de reprise : « Reprends TORIL exactement au dernier point de continuité. Lis intégralement les cinq fichiers du dossier docs/continuite, compare au dépôt PhysiqueRUSH/TORIL et à son catalogue actuel. Respecte les validations, la charte et les sources. Ne régénère aucun portrait validé. Continue un personnage à la fois, en commençant par le prochain ID non validé. »
