# TORIL — Atelier des portraits

Le registre JSON reprend les 312 biographies du jeu au commit a29e60c8e5030f38ead2ebbaf57fc4fc033b3a71 et les descriptions physiques du registre artistique. Les 7 portraits existants sont protégés. Les 10 identifiants du lot pilote sont dans queue.json. Ajouter à protected.json les éventuels portraits déjà validés ailleurs AVANT toute génération.

## Démarrage (API payante, séparée de ChatGPT Plus)

1. Créer une clé API sur https://platform.openai.com/api-keys et activer la facturation API. La clé ne doit jamais être envoyée dans un chat ou enregistrée dans le dépôt.
2. Sur GitHub, Settings > Secrets and variables > Actions > New repository secret, nom OPENAI_API_KEY.
3. Actions > TORIL — Atelier des portraits > Run workflow > mode pilot, batch 10. Le modèle par défaut est gpt-image-1.5 (modifiable par variable TORIL_IMAGE_MODEL). Aucun appel payant n'est effectué en mode preview.
4. Consulter atelier-portraits.html (GitHub Pages), ou les fichiers artwork/drafts/ dans le dépôt. Les brouillons ne sont pas utilisés par le jeu.
5. Pour valider ou refuser : mode approve/reject, champ ids avec les identifiants séparés par des virgules. Le mode approve déplace les WebP dans portraits/ et ajoute leurs chemins à PORTRAITS dans index.html. Le mode protect ajoute des identifiants à la liste protégée. Le mode retry permet une nouvelle tentative uniquement après refus, erreur ou interruption. Relancer ensuite pilot/generate avec les IDs voulus.
6. Quand les 10 pilotes sont approuvés, créer la variable de dépôt TORIL_AUTO=1 pour activer la production quotidienne (10 maximum par exécution, 07:15 UTC). La supprimer pour arrêter. Les brouillons attendent toujours une validation humaine. Aucun portrait déjà protégé, validé, en attente ou en erreur n'est régénéré automatiquement.

Les images sont générées avec deux références graphiques existantes, sans copier leurs identités. Les postures et décors du pilote sont définis individuellement ; les suivants sont individualisés par le modèle à partir des fiches. Le contrôle artistique reste humain.

Si GitHub Pages ne redéploie pas après un commit effectué avec GITHUB_TOKEN, déclencher un déploiement via un commit utilisateur ou configurer un secret optionnel TORIL_PUBLISH_TOKEN avec un jeton à privilèges minimaux (Contents write sur ce seul dépôt). Les brouillons et statuts sont lisibles sur GitHub indépendamment du déploiement. Aucun jeton n'est créé ici. Les fichiers générés sont publics si le dépôt l'est.

En cas d'échec, la production s'arrête sur le premier portrait en erreur, sauvegarde les réussites et ne réessaie pas automatiquement (évite les dépenses répétées). Si le push échoue suite à une modification concurrente du dépôt, récupérer l'artefact du run avant une relance. La commande locale MODE=preview node artwork/produce.cjs permet de vérifier sans frais.
