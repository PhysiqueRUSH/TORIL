# TORIL — Rééquilibrage expérimental V0.7.0 (candidat 5)

**Proposition non installée, à valider.** Catalogue source V0.6.46, commit 0baa68273a32eeba9e42427ca098f57ba132d78e. 312 cartes, 31 factions. Les cinq références ont été consultées ; profils conservés et ajustements fondés sur les notices existantes, sans nouvelle vérification exhaustive des sources primaires. Aucun portrait modifié. Pas de modification d'index.html. Les expressions sont des adaptations TORIL, pas des capacités D&D reproduites textuellement.

## Méthode
Sept variantes, moteur exact du dépôt avec EQ.pre/post neutralisés, 41 850 parties mono symétriques (157 819 duels ; 14 790 542 évaluations hypothétiques) et 1 116 parties supplémentaires contre les trois IA natives (4 097 duels), soit 42 966 parties et 161 916 duels joués. Les essais interrompus ne sont pas comptés. Candidat 5 : 5 580 parties de calibration, 8 370 parties de validation sur trois graines indépendantes (540 par faction, 18 par paire, 465 paires), et 372 parties par IA. Les variantes 6 et 7 n'ont pas donné une amélioration suffisamment robuste : variante 7 sur 7 440 parties indépendantes, 16/31 dans 47–53 %, écart moyen 2,91 pts ; candidat 5, 17/31, écart moyen 2,79 pts. Comparaison non appariée entre variantes, sélection provisoire. Le candidat 5 est donc retenu pour discussion, pas déclaré parfaitement équilibré.

Moteur, règles de résolution, faveurs, blocages et limites inchangés hors EQ. Agents tactiques symétriques (voir audit précédent et harness dans EXPERIMENT_V070_5.json), mains mono de 4 cartes tirées de toutes les cartes de la faction, ordre d'engagement inversé, graines propres à chaque confrontation. IA native évaluée contre l'agent tactique avec tirages de mains mono comparables, mêmes graines aux trois niveaux, 12 parties par faction et niveau ; cette procédure n'est pas le sélecteur de decks réel du jeu. Thwip au même ID 01-10 est testé 4/3 L:e1 sans divinité attestée, mais la biographie technique du catalogue source n'a pas encore été remplacée dans le simulateur. La nouvelle rareté et l'économie n'interviennent pas dans la résolution. Les autres cartes manquantes pour atteindre 320, la collection de départ, les decks optimisés, les alliances et l'interface restent à tester.

## Résultat indépendant

Score = (V + 0,5 N)/540. Référence ancienne : audit tactique mono (240 parties/faction). Écart moyen absolu à 50 % : 10,15 → 2,79 points, soit −72,5 %. Intervalle cible 47–53 % : 6 → 17 factions ; intervalle 45–55 % : 24 factions dans le candidat 5. Min/max : 42,96–56,57 %. Les taux sont des estimations dépendantes des agents, pas des probabilités exactes ; ne pas conclure sur une confrontation particulière avec 18 parties.

| Faction | Avant % | Après % | V / D / N | KO victorieux % | Coeff. faction proposé |
|---|---:|---:|---:|---:|---:|
| Ménestrels | 66,25 | 52,50 | 269 / 242 / 29 | 24,07 | 1,09 |
| Enclave d'Émeraude | 38,33 | 53,61 | 279 / 240 / 21 | 13,33 | 1,39 |
| Eldreth Veluuthra | 53,75 | 44,91 | 232 / 287 / 21 | 27,59 | 1,02 |
| Société du Kraken | 44,38 | 48,24 | 242 / 261 / 37 | 29,81 | 0,99 |
| Shadovars | 63,75 | 50,65 | 264 / 257 / 19 | 33,70 | 0,93 |
| Zhentarim | 35,21 | 55,37 | 283 / 225 / 32 | 31,85 | 0,96 |
| Voleurs de l'Ombre | 65,00 | 50,83 | 264 / 255 / 21 | 31,30 | 0,97 |
| Masques de la Nuit | 54,58 | 42,96 | 228 / 304 / 8 | 20,00 | 1,18 |
| Guilde de Xanathar | 54,79 | 49,91 | 263 / 264 / 13 | 35,37 | 0,91 |
| Rundeen | 62,08 | 49,63 | 262 / 266 / 12 | 34,44 | 0,92 |
| Magiciens Rouges de Thay | 51,67 | 56,57 | 295 / 224 / 21 | 30,93 | 0,97 |
| Confrérie des Arcanes | 61,88 | 46,57 | 238 / 275 / 27 | 27,04 | 1,03 |
| Rune Tordue | 35,63 | 50,28 | 262 / 259 / 19 | 17,78 | 1,24 |
| Culte du Dragon | 35,21 | 49,07 | 261 / 271 / 8 | 38,52 | 0,88 |
| Najara | 59,79 | 55,83 | 282 / 219 / 39 | 29,07 | 1,00 |
| Maison Se'Sehen | 29,79 | 55,00 | 293 / 239 / 8 | 43,15 | 0,83 |
| Maison Extaminos | 40,63 | 45,00 | 234 / 288 / 18 | 26,48 | 1,04 |
| Poing Enflammé | 48,33 | 43,52 | 218 / 288 / 34 | 26,30 | 1,04 |
| Dragons Pourpres | 31,87 | 50,56 | 257 / 251 / 32 | 26,11 | 1,05 |
| Bregan D'aerthe | 47,29 | 50,74 | 262 / 254 / 24 | 30,93 | 0,97 |
| Maison Baenre | 37,08 | 54,35 | 290 / 243 / 7 | 44,63 | 0,82 |
| Clan Battlehammer | 34,79 | 54,54 | 284 / 235 / 21 | 28,89 | 1,00 |
| Tribu du Loup Gris | 70,21 | 50,83 | 266 / 257 / 17 | 27,59 | 1,02 |
| Crocs-Boucliers (Fangshields) | 47,71 | 49,54 | 244 / 249 / 47 | 15,37 | 1,32 |
| Ono Kumi | 63,33 | 43,89 | 218 / 284 / 38 | 25,56 | 1,06 |
| Confrérie de la Flamme Véritable | 52,92 | 47,78 | 245 / 269 / 26 | 25,93 | 1,05 |
| Les Éternels (Everlasting) | 65,63 | 51,39 | 263 / 248 / 29 | 33,33 | 0,94 |
| Légion Dorée | 39,38 | 50,19 | 263 / 261 / 16 | 31,30 | 0,97 |
| Main de Vipère | 47,08 | 49,54 | 257 / 262 / 21 | 30,74 | 0,97 |
| Flotte Impériale Elfique | 56,46 | 49,81 | 259 / 261 / 20 | 30,56 | 0,98 |
| Néogis | 55,21 | 46,39 | 238 / 277 / 25 | 25,00 | 1,07 |

## Shadovars
P+L moyenne 9,6 → 10,6 ; profils : Telamont 6/6, Rivalen 5/6, Brennus 6/5, Clariburnus 6/4, Aglarel 5/5, Hadrhune 5/5, Melegaunt 5/6, Escanor 6/5, Yder 5/5, Lamorak 5/5. Bonus Voile de Néthéril : -1 attaque lorsque l'adversaire engage et investit au moins 4 énergies. Les mises élevées limitent l'activation des talents les plus dévastateurs. Score 63,75 → 50,65 % ; aucune substitution des princes.

## Poudre de saphir

| Difficulté | Parties | KO victorieux | Fréquence | Coefficient | PS moyens par partie avant correction faction |
|---|---:|---:|---:|---:|---:|
| easy | 372 | 136 | 36,56 % | 1,00 | 0,37 |
| normal | 372 | 65 | 17,47 % | 2,10 | 0,37 |
| expert | 372 | 58 | 15,59 % | 2,40 | 0,37 |

Règle proposée : base de 1 PS par victoire totale IA (adversaire à 0 PV et joueur strictement au-dessus de 0), multipliée par 1 / 2,1 / 2,4 selon difficulté. Facteurs proches du ratio empirique q_facile/q_mode (2,09 et 2,34) ; légers arrondis, maintien d'un avantage Expert. Pas de poudre sur nul, abandon ou local. Stockage en centièmes de PS entiers, arrondi uniquement au centième à l'attribution, rituels inchangés 12/30/60/100 PS. Récompense moyenne ≈0,37 PS/partie ; environ 33 / 82 / 163 / 272 parties pour ces quatre rituels avant correction par faction. Débit réel dépend du joueur. 

Compensation optionnelle proposée par faction : q_f lissé = (KO_f + 60 × q_global)/600 avec 540 parties mono indépendantes et q_global=0.289247 ; facteur C_f = clamp(0,8,1,5, sqrt(q_global/q_f)), arrondi au centième. Moyenne pondérée par les quatre cartes initiales de la main si alliances (ne pas utiliser le deck entier ou le seul vainqueur). PS = arrondi au centième de base × multiplicateur difficulté × facteur moyen. Facteurs fixes issus des simulations et révisés uniquement lors des mises à jour, pas ajustés selon les performances du joueur. Sur les 1 116 parties natives de contrôle, le coefficient de variation des gains par faction passe de 0,610 à 0,567 ; amélioration modeste et échantillon de 36 parties/faction insuffisant pour valider un réglage fin. La compensation ne supprime pas toutes les différences de style. Le gain est variable, mais toujours exclusivement lié au KO. Aucun calcul de prix final ni indice marginal par carte à ce stade.

## Modifications exactes du candidat 5 (30 bonus modifiés, 52 profils individuels effectivement modifiés)

| Faction | Règle avant | Règle proposée |
|---|---|---|
| Ménestrels | `sb` | `om>=3:sb` |
| Enclave d'Émeraude | `low:h1` | `low:h2;L:ns2;om>=5:oa2` |
| Eldreth Veluuthra | `!elf:a3` | `!elf:a2` |
| Société du Kraken | `W:dr2` | `W:dr2;L:sn3` |
| Shadovars | `!first:oa4` | `!first&om>=4:oa1` |
| Zhentarim | `W:e1` | `W:e2;L:na4` |
| Voleurs de l'Ombre | `L:e3` | `L:e1` |
| Masques de la Nuit | `W:h2` | `W:h3` |
| Guilde de Xanathar | `st` | `st;first:a2` |
| Rundeen | `en>=oe:a6` | `en>=oe:a5` |
| Confrérie des Arcanes | `m>=3:p1` | `m>=4:p1;m=2:a1` |
| Rune Tordue | `L:rd1` | `L:rd2;om>=3:oa2` |
| Culte du Dragon | `r>=3:l1` | `r>=2:l1;m>=4:a1` |
| Najara | `om>=2:op1min3` | `om>=4:op1min3` |
| Maison Se'Sehen | `W:poi2` | `W:poi2;opo>0:a4;!first:oa1` |
| Maison Extaminos | `op1` | `op1;W:poi1` |
| Poing Enflammé | `m<=2:a4` | `m<=2:a5` |
| Dragons Pourpres | `L:ns2` | `L:ns3;a2` |
| Bregan D'aerthe | `om>m:a2` | `om>=m:a2` |
| Maison Baenre | `l1` | `l1;m>=3:a3` |
| Clan Battlehammer | `om>=4:ol1` | `om>=2:ol1;m>=2:a3` |
| Tribu du Loup Gris | `p1` | `m>=5:p1` |
| Crocs-Boucliers (Fangshields) | `L:ns5` | `L:ns5;W:x1;W&m>=3:x1` |
| Ono Kumi | `op1min3` | `om>=1:op1min3` |
| Confrérie de la Flamme Véritable | `m>=2:a4` | `m>=2:a4;m>=4:a1` |
| Les Éternels (Everlasting) | `!first:a5` | `!first:a4` |
| Légion Dorée | `W:na5` | `W:na5;first:a4` |
| Main de Vipère | `low:l1` | `low:l1;low:a3` |
| Flotte Impériale Elfique | `first:a4` | `first:a2` |
| Néogis | `om>=3:oa2` | `om>=2:oa3` |

| ID | Personnage | Avant P/L et règle | Après P/L et règle |
|---|---|---|---|
| 01-10 | Thwip (remplace Finder) | 3/5 `m<=1:a4` | 4/3 `L:e1` |
| 02-10 | Amarith Coppervein | 3/4 `prevsame:a3` | 4/4 `prevsame:a3` |
| 03-06 | Talindra Amalith | 6/5 `same>=2:a4` | 6/5 `same>=2&m>=2:a4` |
| 04-06 | Rool | 3/5 `om>m:st` | 4/5 `om>m:st` |
| 04-08 | Khaspere Drylund | 4/4 `low:pe` | 4/4 `low:pe;W:e1` |
| 04-10 | Vestress | 3/5 `!first:l1` | 5/5 `m>=3:st` |
| 05-01 | Telamont Tanthul | 6/6 `m>=2:p2` | 6/6 `m>=4:p2` |
| 05-02 | Rivalen Tanthul | 5/6 `r>=3:sb` | 5/6 `m>=3:sb` |
| 05-03 | Brennus Tanthul | 6/5 `r>=2:a5` | 6/5 `m>=4:a4` |
| 05-04 | Clariburnus Tanthul | 6/3 `en<oe:a4` | 6/4 `m>=4&en<oe:a4` |
| 05-05 | Aglarel Tanthul | 4/5 `m>=2:rd2` | 5/5 `m>=4:rd2` |
| 05-06 | Hadrhune | 5/4 `ahead:oa2` | 5/5 `m>=3&ahead:oa2` |
| 05-07 | Melegaunt Tanthul | 3/6 `hp<=10:l3` | 5/6 `m>=4&hp<=10:l3` |
| 05-08 | Escanor Tanthul | 4/4 `r=3:a4` | 6/5 `m>=5:l2` |
| 05-09 | Yder Tanthul | 5/3 `ot:oa3` | 5/5 `m>=4:oa4` |
| 05-10 | Lamorak Tanthul | 5/5 `!b:a4` | 5/5 `!b&ahead:a4` |
| 06-02 | Manshoon | 5/6 `W:ns1` | 6/6 `m>=3:ns2` |
| 06-05 | Scyllua Darkhope | 3/6 `first:p2` | 5/5 `first:p1` |
| 07-01 | Aran Linvail | 6/6 `L:e4` | 6/6 `L:e2` |
| 08-05 | Le Chevalier du Crépuscule | 3/6 `ahead:pl` | 4/6 `ahead:pl` |
| 09-04 | Nar'l Xibrindas | 5/3 `mix:a3` | 5/4 `mix:a3` |
| 10-03 | Kalil yi Tulmon | 5/4 `ahead:pe` | 5/4 `ahead:pe;W:e1` |
| 10-10 | Nabil | 3/5 `low:rd2` | 4/5 `low:rd2` |
| 13-07 | Rysellan | 3/6 `!ob:l2` | 5/6 `m>=3&!ob:l2` |
| 14-05 | Daurgothoth | 4/5 `ahead:a4` | 6/6 `m>=4:l2` |
| 15-03 | Ssenstyr Sresshin | 5/6 `m=om:a6` | 5/6 `m=om:a5` |
| 15-06 | L’un des Sept | 5/4 `om>=2:oa4` | 5/4 `om>=3:oa4` |
| 16-01 | Luaire Farwander | 5/5 `W:dr3` | 6/5 `W:dr3` |
| 16-02 | Ishar | 6/5 `opo>0:l2` | 6/5 `opo>0:l2;W:poi1` |
| 16-04 | Zhekk | 6/3 `opo>0:a3` | 6/3 `opo>0:a4` |
| 16-07 | Sarsor yi Tashluta | 4/5 `om>m:oa5` | 5/5 `om>m:oa5` |
| 16-10 | Tziss | 3/5 `m>=2:x1` | 4/5 `m>=2:x1` |
| 17-02 | Dmetrio Extaminos | 5/5 `loss:p3` | 5/5 `loss:p2` |
| 17-05 | Ssibalentanamas | 4/5 `opo>0:p2` | 5/5 `opo>0:p2` |
| 17-08 | Merek | 3/4 `m<=1:rd2` | 4/4 `m<=1:rd2` |
| 19-06 | Thomdor | 5/5 `W:ns3` | 5/5 `W:ns4` |
| 21-05 | Yvonnel Baenre | 4/5 `r=3:sb` | 5/6 `r>=3:sb` |
| 21-09 | Methil El-Viddenvelp | 5/3 `op>=5:op1` | 5/4 `op>=5:op1` |
| 22-10 | Stumpet Rakingclaw | 4/5 `po>0:clean` | 4/5 `po>0:clean;L:h1` |
| 23-01 | Alrik Tenstone | 6/6 `b:p1` | 6/6 `m>=4:p1` |
| 23-02 | Hadrik Longtooth | 5/5 `won:a5` | 5/5 `won:a4` |
| 24-09 | Borrin | 5/3 `loss:a3` | 5/4 `loss:a3` |
| 24-10 | Pell | 3/5 `first:sb` | 4/4 `first:sb` |
| 25-01 | Ono Noburo | 6/6 `m<=om:oa6` | 6/6 `m<om:oa5` |
| 25-02 | Ono Arieki | 6/5 `m<om:sb` | 6/5 `m<=om:sb` |
| 25-06 | Ono Chuemon | 5/3 `r<=2:a2` | 5/4 `r<=2:a2` |
| 25-10 | Ono Sabero | 3/3 `m=1:a5` | 3/4 `m=1:a5` |
| 28-08 | Domincus | 4/5 `hp<=8:h2` | 4/5 `hp<=10:h2` |
| 29-06 | L’Ancêtre | 6/6 `!first:oa8` | 6/6 `!first:oa6` |
| 29-10 | Zitli | 3/4 `ahead:ns1` | 4/4 `ahead:ns2` |
| 30-07 | Serin Ghar | 6/5 `won:l3` | 6/5 `won:l2` |
| 31-10 | Brassons | 3/4 `ahead:rd1` | 3/4 `ahead:rd2` |

## Points non résolus
Masques de la Nuit, Poing Enflammé, Ono Kumi et Eldreth Veluuthra restent légèrement ou nettement sous la cible ; Thay, Najara et Zhentarim au-dessus. Réglages fins par tests appariés avant publication, sans altérer la puissance canonique. Le candidat 5 est le meilleur retenu sur les critères indépendants considérés, pas un optimum démontré. Les 14 factions hors 47–53 % ne sont pas déclarées équilibrées. Vérifier également l'IA et ses sélections de deck, la nouvelle économie (prix, primes, invocation), les mains extrêmes et les alliances. Le moteur publié et les sauvegardes restent inchangés.

Données : `EXPERIMENT_V070_1.json` à `EXPERIMENT_V070_7.json`, `VALIDATION_V070_5_MONO_A/B/C.json` (trois fichiers), `VALIDATION_V070_5_IA_EASY/NORMAL/EXPERT.json`, `VALIDATION_V070_7_MONO_B.json`. Le harness se trouve dans les fichiers expérimentaux et la validation IA facile.
