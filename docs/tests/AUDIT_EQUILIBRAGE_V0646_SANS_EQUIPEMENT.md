# Audit de l’équilibrage — V0.6.46, sans équipement

9 décembre 2026. Source : `index.html` au commit `a0b853f7cf0806bc2303d6507916f2b45c4e3447`. 31 factions, 312 cartes. Aucune modification du moteur en production.

## Méthode et portée

Extraction et exécution JavaScript du catalogue `const DATA` et du moteur entre `const clamp=` et `function reward(`, sans navigateur. Les deux appels EQ.pre et EQ.post sont neutralisés, le reste du moteur (talents, bonus, faveurs, effets persistants, résolution du blocus) est conservé. Pas de nouvelle règle V0.7.0. Les agents de test sont symétriques et distincts de l’IA native complète. Le premier agent sélectionne aléatoirement carte, mise et faveur selon la branche facile actuelle ; le second teste les cartes légales et les mises 0, moyenne−1, moyenne, moyenne+2 et tout le budget, avec ou sans faveur, par évaluation du duel exact contre deux cartes adverses échantillonnées (ou carte connue en réponse), deux mises adverses prévues ; évaluation 2×différence PV +1,35×différence énergie avant fin, ±1 victoire du duel, valeur tactique native, ±30 victoire finale, bruit 0,15. Dernier duel : toute l’énergie disponible, avec ou sans faveur. Blocus résolu symétriquement sur la carte de plus forte somme P+L. Tirage de mains de quatre cartes, inversion des positions et du premier joueur à chaque paire. Générateur déterministe Mulberry32. Graines 784691 (aléatoire), 529301 et 932777 (tactique), 743856 (bifaction). Les mains bifaction comportent deux cartes de la faction évaluée et deux cartes identiques d’une faction partenaire tirée parmi les 29 autres pour les deux camps. Ce protocole ne constitue pas un test de tous les decks possibles ni des decks de débutants à collection limitée. Il ne valide pas les nouveaux prix, primes ou invocations. Aucun test visuel ou humain.

Une première campagne de 11 160 parties / 43 411 duels a été écartée des conclusions : l’inversion des positions ne changeait pas l’identité de la faction qui engageait. Le protocole corrigé alterne les factions au premier duel. Les résultats retenus :

| Campagne | Parties | Duels joués | KO victorieux | Nuls | Évaluations tactiques de duels | Parties par faction |
|---|---:|---:|---:|---:|---:|---:|
| Aléatoire corrigé | 11160 | 43378 | 3919 | 621 | 0 | 720 |
| Tactique mono 1 | 1860 | 7071 | 1169 | 67 | 665447 | 120 |
| Tactique mono 2 | 1860 | 7064 | 1173 | 62 | 662504 | 120 |
| Tactique bifaction | 1860 | 7029 | 1155 | 79 | 659402 | 120 |
| Total retenu | 16740 | 64542 | 7416 | 829 | 1987353 | 1080 |

Score = (victoires + 0,5 × nuls) / parties. Les 465 paires de factions sont toutes couvertes dans chaque campagne. 24 parties par paire en aléatoire, 8 en tactique mono cumulé, 4 en bifaction ; échantillons par paire trop faibles pour conclure à un contre spécifique. Les valeurs sont conditionnelles aux stratégies testées. Contrôles de bornes PV 0–15, énergie 0–15 et pouvoir 1–8 sur tous les duels joués ; aucune exception. Une seule double mise à zéro des PV dans la série aléatoire corrigée, comptée nulle.

## Résultats

| Faction | Aléatoire % | Tactique mono % | V / D / N mono tactique | Bifaction % |
|---|---:|---:|---:|---:|
| Tribu du Loup Gris | 45,83 | 70,21 | 167 / 70 / 3 | 57,50 |
| Ménestrels | 51,53 | 66,25 | 155 / 77 / 8 | 58,75 |
| Les Éternels | 53,75 | 65,63 | 152 / 77 / 11 | 60,83 |
| Voleurs de l’Ombre | 44,72 | 65,00 | 148 / 76 / 16 | 65,00 |
| Shadovars | 53,75 | 63,75 | 150 / 84 / 6 | 58,75 |
| Ono Kumi | 49,72 | 63,33 | 147 / 83 / 10 | 54,17 |
| Rundeen | 57,71 | 62,08 | 147 / 89 / 4 | 58,75 |
| Confrérie des Arcanes | 42,22 | 61,88 | 141 / 84 / 15 | 57,92 |
| Najara | 46,04 | 59,79 | 139 / 92 / 9 | 67,92 |
| Flotte Impériale Elfique | 55,56 | 56,46 | 132 / 101 / 7 | 54,17 |
| Néogis | 46,18 | 55,21 | 128 / 103 / 9 | 52,50 |
| Guilde de Xanathar | 51,25 | 54,79 | 129 / 106 / 5 | 40,00 |
| Masques de la Nuit | 49,86 | 54,58 | 128 / 106 / 6 | 41,67 |
| Eldreth Veluuthra | 56,60 | 53,75 | 124 / 106 / 10 | 42,50 |
| Confrérie de la Flamme Véritable | 46,94 | 52,92 | 122 / 108 / 10 | 48,33 |
| Magiciens Rouges de Thay | 56,32 | 51,67 | 120 / 112 / 8 | 52,08 |
| Poing Enflammé | 54,37 | 48,33 | 109 / 117 / 14 | 45,00 |
| Crocs-Boucliers | 50,90 | 47,71 | 105 / 116 / 19 | 47,92 |
| Bregan D’aerthe | 50,00 | 47,29 | 111 / 124 / 5 | 48,33 |
| Main de Vipère | 47,36 | 47,08 | 111 / 125 / 4 | 55,83 |
| Société du Kraken | 43,54 | 44,38 | 102 / 129 / 9 | 42,92 |
| Maison Extaminos | 51,60 | 40,63 | 92 / 137 / 11 | 50,83 |
| Légion Dorée | 57,36 | 39,38 | 92 / 143 / 5 | 50,83 |
| Enclave d’Émeraude | 43,13 | 38,33 | 87 / 143 / 10 | 40,83 |
| Maison Baenre | 49,79 | 37,08 | 87 / 149 / 4 | 52,08 |
| Rune Tordue | 52,22 | 35,63 | 81 / 150 / 9 | 39,17 |
| Zhentarim | 45,76 | 35,21 | 80 / 151 / 9 | 43,33 |
| Culte du Dragon | 45,49 | 35,21 | 81 / 152 / 7 | 46,25 |
| Clan Battlehammer | 48,75 | 34,79 | 80 / 153 / 7 | 41,25 |
| Dragons Pourpres | 52,85 | 31,87 | 73 / 160 / 7 | 35,83 |
| Maison Se’Sehen | 48,89 | 29,79 | 71 / 168 / 1 | 38,75 |

## Verdict et pistes à valider

- Loup Gris : +1 pouvoir inconditionnel très performant ; tester une condition de mise ou de contexte, conserver l’identité lycanthrope. Voleurs de l’Ombre : récupération de 3 énergies en défaite, tester 2. Rundeen : +6 attaque sous condition d’énergie, tester +4. Les Éternels : +5 attaque en réponse, tester +4 ou condition alternative. Ono Kumi : réduction de pouvoir permanente, tester une condition distinctive. Ménestrels : neutralisation du bonus sans condition, analyser avant retouche. Shadovars : forts mais pas premiers ; garder la puissance canonique et tester les conditions d’activation des talents et le bonus −4 attaque en réponse, éventuellement −3 ; ne pas augmenter massivement P/L sans compensation. Najara : signal surtout en bifaction, à vérifier avec plus de partenaires. Rune Tordue, Se’Sehen, Dragons Pourpres, Battlehammer, Baenre, Zhentarim, Culte du Dragon et Enclave d’Émeraude : analyser les talents et bonus trop réactifs ou peu rentables ; renforcer sans homogénéiser. Kraken : déficitaire dans les trois campagnes, examiner profils et économie du bonus de victoire avant toute hausse. Pas de changements mécaniques validés par cet audit.
- KO : 35,1 % des parties aléatoires corrigées, 63,0 % des parties tactiques mono, 62,1 % en bifaction. Pour un camp symétrique, KO victorieux ≈ 31,5 % des parties tactiques mono (et non 63 %). Les vrais taux Facile/Normal/Expert sont à mesurer séparément contre l’IA native avant de figer les coûts de poudre. En mono tactique, la faction du Loup Gris a 110 KO victorieux sur 240 parties, les Crocs-Boucliers 27 ; l’accès à la poudre peut varier sensiblement même à équilibre de victoire comparable.
- Prochaines étapes : tests ciblés d’ablation des bonus, des talents, scénarios avec decks optimisés et collections de départ, véritable IA aux trois difficultés, estimation marginale des cartes, recalibrage des récompenses et prix, puis validation avant intégration. Les 8 portraits validés restent à intégrer en fin de lot ; Escanor est encore au stade direction artistique validée.
