// Device coordinates in mm, measured from lower left of the training panel.
// Functional paths are read left to right. One array entry = one distinct function.
const dossiers = [
[
{
job:"Réaliser un tableau deux rangées, un couloir à trois accès, deux points radio et une liaison de bureau. Le contact tarifaire est simulé. Le ballon est représenté par un voyant.",
parts:"TD 240 1240 Tableau 2 × 13 et protections;L1 610 1820 DCL couloir;BP1 470 1100 Poussoir;BP2 750 1100 Poussoir;BP3 1030 1100 Poussoir;A 810 1820 Lampe et récepteur A;B 1030 1820 Lampe et récepteur B;CE 240 670 Voyant ballon;VDI 240 350 Coffret courant faible;J1 1030 350 RJ45 bureau;G 750 810 Commande de groupe",
extra:"1 télérupteur T, 1 contacteur K, 2 commandes locales radio, câble cuivre à quatre paires, ICTA. Réserver les cheminements de communication.",
paths:["Éclairage|Départ éclairage|Contact T|L1","Impulsion|BP1 ∥ BP2 ∥ BP3|Bobine T|Bascule de T","Tarif auto|Départ commande|Contact HC|Bobine K","Ballon|Départ spécialisé|Contacts K|CE","Radio|Locale A ou B|Récepteur associé|A ou B","Groupe|G marche / arrêt|Récepteurs A + B|A et B","Données|VDI|Lien droit|J1"],
work:"Repérer sur TD les fonctions éclairage, commande tarifaire, puissance ballon et alimentation radio. Sur le schéma développé, les trois contacts momentanés normalement ouverts sont en parallèle. Ils agissent sur la même bobine T. Le contact de puissance T change d’état à chaque impulsion. Le contact HC pilote K en automatique. Les contacts K alimentent le voyant CE.",
tests:["L1 éteint, BP1 puis BP2 puis BP3|Allumé, éteint, allumé. Chacun agit sur la même lampe.","Automatique, HP puis HC|CE éteint puis allumé dans cette simulation.","A et B éteints, local A, groupe marche, groupe arrêt|10 → 11 → 00, dans l’ordre A puis B.","J1, carte 1→1, 2→2, 3→6, 6→3, reste droit|Inversion 3/6. Inspecter les deux extrémités puis obtenir 1→1 à 8→8. La carte ne localise pas seule le défaut."]
},
{
job:"Poser sous IRL deux commandes d’escalier, un hublot et un combiné compatible N+4. Minuterie et platine de rue déjà installées. Ne pas modifier le tableau collectif.",
parts:"X2 180 1700 Boîte des communs;H1 620 1820 Hublot;P1 240 1060 Poussoir bas;P2 920 1060 Poussoir haut;I1 620 1310 Combiné N+4;XW 1040 1600 Attente interphonie",
extra:"Colliers, tubes IRL, accessoires de finition, liaison selon notice du portier. Temporisation demandée 120 s sans nouvelle impulsion.",
paths:["Commande|P1 ∥ P2|X2 retour BP|Minuterie","Éclairage|Minuterie|X2 retour lampe|H1","Visiteur|Platine de rue|XW appel / audio|I1","Ouverture|I1 demande|Contrôle d’accès|Gâche"],
work:"Distinguer à X2 le retour des poussoirs et la sortie temporisée vers H1. Les deux poussoirs donnent la même demande. La minuterie existante assure l’extinction. Reporter les fonctions d’appel et de phonie à partir de la notice N+4 sans supposer de numéro de borne.",
tests:["Impulsion P1 à 0 s, aucune relance|H1 allumé à 60 s puis éteint après 120 s. Refaire depuis P2.","Appel puis conversation puis demande d’ouverture|Sonnerie au bon logement, audio dans les deux sens et libération de la gâche sont trois critères séparés."]
},
{
job:"Équiper une zone de vente sur goulotte. Installer une prise par départ, un éclairage commandé, un BAES et un arrêt d’urgence. TGBT, télécommande et bobine MN préinstallés. Ne pas intervenir dans le TGBT.",
parts:"X3 200 1700 Arrivées tertiaires;E1 650 1800 Éclairage;S1 230 1050 Interrupteur;PC1 440 420 Prise vente;PC2 880 420 Prise caisse;BA1 1000 1800 BAES;AU 990 1100 Arrêt d’urgence",
extra:"Goulotte avec séparation adaptée, cadres, embouts et étiquettes. Sur le plan, AA et TC désignent respectivement alimentation BAES et télécommande.",
paths:["Vente|X3 prises 1|Circuit 1|PC1","Caisse|X3 prises 2|Circuit 2|PC2","Normal|X3 éclairage|S1|E1","Sécurité|X3 AA|Alimentation|BA1","Repos|Télécommande|X3 TC|BA1","Arrêt|AU|Circuit de sécurité|MN au TGBT"],
work:"Affecter un repère distinct à chaque départ prises. Identifier séparément l’alimentation surveillée et la télécommande du BAES. La commande de repos n’est pas l’interrupteur de l’éclairage normal. La MN provoque le déclenchement si sa tension devient insuffisante. Le schéma du tableau détermine les départs concernés.",
tests:["S1 ouvert, alimentation BAES normale|E1 éteint, BA1 en veille. L’extinction volontaire ne simule pas la perte du réseau surveillé.","Perte simulée de la source surveillée|BA1 passe en secours si disponible. Consigner toute anomalie.","Étude sur plan de l’arrêt|Repérer le dispositif associé à MN et les départs en aval. Ne pas déduire une coupure de tout le bâtiment."]
}
],
[
{
job:"Rénover un séjour. Réaliser un va-et-vient pour L1 et une variation séparée pour L2. Préparer la commande du convecteur simulé. Le plan indique CH1 et le bordereau CH2. Demander une clarification avant affectation.",
parts:"TD 190 1350 Tableau;V1 410 1080 Va-et-vient entrée;V2 960 1080 Va-et-vient séjour;L1 550 1780 DCL;L2 960 1780 LED;D1 700 1080 Variateur;TH 700 1400 Gestionnaire fil pilote;CH 970 490 Convecteur simulé",
extra:"Deux mécanismes va-et-vient, deux navettes, récepteur de variation et lampe avec notice de compatibilité. Hypothèse après clarification : CH1 retenu.",
paths:["Principal|Départ lumière|Commun V1|Navettes 1 et 2","Retour|Navettes 1 et 2|Commun V2|L1","Variation|Départ lumière|D1 compatible|L2","Puissance|Départ chauffage|CH1|Convecteur","Ordre|TH compatible|Fil pilote|Entrée CH1"],
work:"V1 sélectionne une navette et V2 choisit celle reliée au retour lampe. Avec les deux sélecteurs sur la même navette, le chemin est fermé. Le variateur appartient au second éclairage. Faire valider CH1 sur tous les documents. Le fil pilote peut rester sous tension indépendamment du départ chauffage.",
tests:["V1/V2 sur navettes 11, 12, 21, 22|Dans le modèle proposé L1 est allumé, éteint, éteint, allumé.","L2 au minimum et au maximum|Variation stable sur la plage prévue. Vérifier type de LED, puissance admissible et charge minimale.","Ordre éco vers CH1|Vérifier la réception de l’ordre sur le simulateur, indépendamment de la chauffe instantanée."]
},
{
job:"Déposer sur le plan le combiné incompatible. Sélectionner la bonne référence et représenter le circuit temporisé. Le palier reste allumé après trois minutes pour une consigne de 60 s.",
parts:"X2 180 1740 Boîte collective;H2 620 1750 Luminaire;P1 250 1110 Poussoir;I2 860 1280 Combiné à sélectionner;XW 1030 1660 Attente portier",
extra:"Deux fiches de stock, A pour N+4 uniquement, B pour N+1 validé par le constructeur de la platine. Relevé simulé remis après diagnostic initial sous le corrigé.",
paths:["Portier|Platine N+1|XW|I2 modèle B","Commande|P1|X2 demande|Minuterie","Éclairage|Sortie temporisée|X2 lampe|H2"],
work:"Écarter A et motiver le choix de B dans le compte rendu. Prévoir un contrôle de l’appel, de la conversation et de l’ouverture. Pour l’éclairage, distinguer mode permanent, commande maintenue et contournement du contact. Le relevé simulé indique entrée au repos, sélecteur sur marche permanente. Le mode suffit à expliquer le défaut.",
tests:["Retour simulé au mode temporisé puis une impulsion|H2 s’allume puis s’éteint après 60 s sans relance.","P1 au repos et sortie inactive mais H2 allumé|Cette variante oriente vers un autre chemin d’alimentation. Suspendre et faire contrôler le repérage."]
},
{
job:"Aménager un bureau. Poser deux liaisons droites, un déclencheur incendie et un détecteur d’intrusion. Relever le défaut de J2. Les équipements centraux sont fournis.",
parts:"VDI 170 1420 Coffret de brassage;J1 440 480 RJ45 poste 1;J2 940 480 RJ45 poste 2;DM 230 1060 Déclencheur incendie;IR 950 1780 Détecteur intrusion;IF 540 1750 Interface incendie;IS 740 1430 Interface sûreté",
extra:"Deux liens cuivre dédiés, testeur de câblage, câbles et accessoires adaptés aux deux systèmes. Fiche J2 : 1, 2, 3, 4, 5, 6, ouvert, 8.",
paths:["Poste 1|Port VDI 1|Câble D1|J1","Poste 2|Port VDI 2|Câble D2|J2","Incendie|DM|IF|Centrale incendie","Intrusion|IR|IS|Centrale intrusion"],
work:"J2 présente une coupure sur la position 7. Identifier les deux extrémités D2, vérifier les cordons de test et localiser le défaut avant reprise. Pour une liaison droite conserver la convention prescrite aux deux extrémités. Ne pas mélanger les interfaces incendie et sûreté.",
tests:["J1 puis J2 après correction|Deux relevés distincts, chacun de 1→1 à 8→8. La continuité seule ne certifie pas le débit.","Scénario papier déclenchement DM puis passage devant IR|DM signale un événement incendie manuel. IR signale une présence dans la zone configurée, sous les conditions d’armement prévues."]
}
],
[
{
job:"Poser deux éclairages sur récepteurs radio et un contacteur de ballon simulé. Les deux commandes locales agissent. G ne commande que A. En heures creuses simulées, le voyant CE reste éteint en automatique.",
parts:"TD 180 1340 Tableau et K;A 530 1790 Lampe avec récepteur A;B 970 1790 Lampe avec récepteur B;S1 500 1100 Commande A;S2 970 1100 Commande B;G 740 1330 Émetteur groupe;CE 740 550 Voyant ballon",
extra:"Deux récepteurs compatibles, trois émetteurs, simulateur HP/HC et K. Associer uniquement selon la notice disponible.",
paths:["Local A|S1|Récepteur A|A","Local B|S2|Récepteur B|B","Groupe|G|Groupes A + B|Marche ou arrêt","Commande|Signal HC|Mode auto|Bobine K","Puissance|Départ ballon|Contacts K|CE"],
work:"L’action locale valide chaque voie séparément. Vérifier l’appartenance de B au groupe et le type d’ordre mémorisé. Relever la configuration avant modification. Pour K, la marche forcée réussie confirme seulement le fonctionnement dans ce mode. Contrôler sur dossier le signal tarifaire, le sélecteur et le circuit de commande.",
tests:["État initial 01 puis G marche|11 attendu. Ce seul essai masque le défaut si B était déjà allumé.","État initial 00 puis G marche puis G arrêt|11 puis 00. Refaire depuis 10 et 01.","K en arrêt, auto HP, auto HC, forcé|Pour ce modèle CE vaut 0, 0, 1, 1. Un écart en auto ne prouve pas une panne du contacteur."]
},
{
job:"Installer un hublot commandé par détection et une prise indépendante. Réglages d’exercice : seuil 40 lux et temporisation 90 s à partir de la dernière détection. La zone doit couvrir l’arrivée de l’escalier.",
parts:"X2 180 1730 Boîte des communs;D 940 1700 Détecteur;H 580 1780 Hublot;PC 500 470 Prise de service",
extra:"Tube IRL et accessoires. Hypothèse de fonctionnement : une détection sous le seuil déclenche et relance le délai.",
paths:["Présence|Zone de passage|D et seuil lux|Temporisation","Éclairage|X2 lumière|Sortie commandée|H","Service|X2 prises|Départ distinct|PC"],
work:"Orienter D vers le passage selon la notice et prévoir les obstacles. La prise de service n’est pas commandée par D. Le seuil explique une absence de réaction de jour lorsque l’éclairement dépasse la consigne.",
tests:["100 lux, H initialement éteint, passage|Pas d’allumage attendu.","20 lux, passages à 0 et 60 s|H s’allume à 0 s et reste allumé jusque vers 150 s. À 100 s il doit encore éclairer.","Fin de temporisation|La prise reste indépendante de l’extinction de H."]
},
{
job:"Créer une réserve d’entrepôt. Poser un chemin de câbles horizontal de 1 000 mm, une descente en goulotte et deux prises sur départs distincts. Prévoir éclairage normal, BAES et arrêt à émission MX.",
parts:"X3 100 1800 Arrivées;JB 600 1800 Dérivation;BA 1100 1800 BAES;E 350 1530 Éclairage;AU 970 1110 Arrêt;S 600 1060 Interrupteur;P1 420 450 Prise préparation;P2 890 450 Prise stock",
extra:"Chemin X3–JB–BA. Goulotte de JB jusqu’à y = 450 mm puis branche horizontale de P1 à P2. Ajouter 10 % de réserve de commande sur ces profilés uniquement. Autres liaisons sur supports existants.",
paths:["Préparation|X3 prises 1|Repère 1|P1","Stock|X3 prises 2|Repère 2|P2","Normal|X3 lumière|S|E","Secours|X3 alimentation|Départ BAES|BA","Repos|Télécommande|Ligne dédiée|BA","Arrêt|AU|Ordre électrique|MX au TGBT"],
work:"Chemin brut 1 000 mm. Goulotte verticale 1 800 − 450 = 1 350 mm et traverse 890 − 420 = 470 mm. Total 1 820 mm. Avec la marge fictive de commande, prévoir 1 100 mm de chemin et 2 002 mm de goulotte avant arrondi aux longueurs commerciales. Ajuster les coupes aux accessoires réels. La MX agit à réception d’un ordre électrique, contrairement à la MN.",
tests:["Inventaire avant pose|Prévoir dérivation, terminaison, supports et fixations adaptés. Vérifier les encombrements avec les notices.","Simulation perte éclairage surveillé|BA passe en secours. Distinguer alimentation, télécommande et autotests SATI.","Étude de l’arrêt|Décrire les circuits commandés sur le schéma du TGBT et signaler toute information manquante. Ne pas présumer du comportement sur rupture d’un fil."]
}
]]
