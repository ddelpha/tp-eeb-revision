const questions = [
  [
    "1",
    "Charge résistive de 2 300 W sous 230 V. Intensité théorique ?",
    "10 A",
    "5 A",
    "23 A",
    "I = P/U à facteur de puissance égal à 1. Ce calcul seul ne dimensionne pas un circuit."
  ],
  [
    "1",
    "Un interrupteur différentiel porte 40 A et 30 mA. Que signifie 30 mA ?",
    "Sensibilité différentielle assignée",
    "Courant permanent admissible",
    "Pouvoir de coupure",
    "Le calibre et le courant différentiel assigné sont deux caractéristiques différentes."
  ],
  [
    "1",
    "Deux interrupteurs commandent une même lampe depuis deux endroits. Quel montage classique ?",
    "Va-et-vient",
    "Double allumage",
    "Simple allumage bipolaire",
    "Deux inverseurs et deux navettes permettent cette commande."
  ],
  [
    "1",
    "Le plan et la nomenclature donnent des repères contradictoires. Que faire ?",
    "Identifier la contradiction et demander clarification",
    "Choisir le moins cher",
    "Se fier à la couleur du dessin",
    "Un repère incohérent peut conduire à une mauvaise affectation. Tracer la réponse du responsable."
  ],
  [
    "2",
    "Quel appareil sert à la vérification d’absence de tension en basse tension ?",
    "VAT dédié adapté et vérifié",
    "Détecteur sans contact seul",
    "Pince ampèremétrique",
    "Une absence de courant ou de signal ne prouve pas une absence de tension."
  ],
  [
    "2",
    "Un essai d’éclairage est réussi. Que prouve-t-il sur le conducteur de protection ?",
    "Rien sur sa continuité",
    "Que sa résistance est nulle",
    "Que la terre est conforme",
    "Le fonctionnement et la protection sont des vérifications distinctes."
  ],
  [
    "2",
    "Quel instrument est destiné au contrôle de la résistance d’isolement ?",
    "Mégohmmètre",
    "Telluromètre",
    "Testeur RJ45",
    "Essai spécifique sur installation préparée selon la procédure, avec précautions pour les appareils sensibles."
  ],
  [
    "2",
    "Quel résultat empêche la mise en service ?",
    "Continuité du PE non établie sur une prise avec terre",
    "Repère conforme au plan",
    "Notice disponible",
    "Arrêter et signaler. Lever le défaut et refaire les vérifications avant toute autorisation."
  ],
  [
    "3",
    "Quel dispositif éteint automatiquement un éclairage après un délai ?",
    "Minuterie",
    "Télérupteur standard sans temporisation",
    "Contacteur simple",
    "Une minuterie gère le temps. Un télérupteur classique conserve son état."
  ],
  [
    "3",
    "Un poussoir commande un luminaire par impulsions. Que vérifier pour choisir le modèle ?",
    "Type de contact et caractéristiques du circuit de commande",
    "Seulement la puissance de la lampe",
    "Seulement le nombre de points lumineux",
    "La notice définit le contact attendu et ses caractéristiques."
  ],
  [
    "3",
    "Dans une cage d’escalier, comment vérifier la conformité fonctionnelle ?",
    "Comparer chaque point de commande et la temporisation au cahier des charges",
    "Vérifier uniquement le premier étage",
    "Regarder le voyant du tableau",
    "Les essais autorisés doivent couvrir les scénarios demandés."
  ],
  [
    "3",
    "Une boîte est alimentée depuis un tableau collectif. Votre tableau logement suffit-il pour conclure à l’absence de tension ?",
    "Non, une autre origine est possible",
    "Oui si le palier est éteint",
    "Oui si le logement est isolé",
    "Identifier toutes les sources et respecter la consignation du centre."
  ],
  [
    "4",
    "Une mise en sécurité d’un logement ancien garantit-elle la conformité intégrale au neuf ?",
    "Non",
    "Oui dans une maison",
    "Oui après un changement de tableau",
    "Elle traite les dangers essentiels. La conformité intégrale a une portée plus large."
  ],
  [
    "4",
    "Quel défaut concerne la protection contre les surintensités ?",
    "Calibre inadapté à la section du conducteur",
    "Absence de prise TV",
    "Absence de variateur",
    "La protection doit être coordonnée avec les conducteurs et leurs conditions de pose."
  ],
  [
    "4",
    "Dans une salle d’eau, que faut-il examiner en particulier ?",
    "Volumes, matériels autorisés et liaison équipotentielle",
    "Couleur du carrelage",
    "Seulement la présence d’une fenêtre",
    "Les règles dépendent de la géométrie et de la nature des matériels."
  ],
  [
    "4",
    "Un tableau laisse des parties actives accessibles. Quelle priorité ?",
    "Empêcher l’accès et signaler le danger",
    "Poser une étiquette seule",
    "Vérifier uniquement la facture",
    "Le risque de contact direct exige une protection effective."
  ],
  [
    "5",
    "Quel est le rôle d’un BAES ?",
    "Assurer un éclairage de sécurité lors de la défaillance de l’éclairage normal",
    "Protéger contre les surcharges",
    "Alimenter toutes les prises",
    "Distinguer éclairage normal, alimentation du bloc et télécommande."
  ],
  [
    "5",
    "Que signifie NO pour un contact au repos ?",
    "Normalement ouvert",
    "Normalement fermé",
    "Toujours alimenté",
    "On lit le schéma dans son état de référence."
  ],
  [
    "5",
    "Que désigne la sélectivité des protections ?",
    "Limiter autant que possible la coupure à la partie en défaut",
    "Couper systématiquement tout le bâtiment",
    "Utiliser des calibres identiques",
    "Elle nécessite une coordination des protections, vérifiée avec les données adaptées."
  ],
  [
    "5",
    "Un plan prévoit deux circuits de prises sur la même goulotte. Quel document aide à les distinguer ?",
    "Schéma de distribution et repérage des départs",
    "Notice du luminaire",
    "Plan de façade seul",
    "Des prises voisines peuvent relever de départs différents."
  ],
  [
    "6",
    "Un testeur simple valide les huit conducteurs. La catégorie de performance du lien est-elle certifiée ?",
    "Non",
    "Oui toujours",
    "Oui pour du câble blindé",
    "Le câblage de base et la certification de performances sont deux contrôles différents."
  ],
  [
    "6",
    "Que risque-t-on en détorsadant excessivement les paires ?",
    "Davantage de diaphonie",
    "Une hausse de la section",
    "Un changement de tension secteur",
    "Préserver la géométrie des paires selon la notice."
  ],
  [
    "6",
    "Le dossier impose T568B pour un lien droit. Quel choix aux deux extrémités ?",
    "B et B",
    "A et B",
    "B et ordre libre",
    "Appliquer le même brochage spécifié aux deux extrémités."
  ],
  [
    "6",
    "Pourquoi prévoir la séparation des cheminements énergie et communication ?",
    "Sécurité et maîtrise des perturbations",
    "Uniquement pour la couleur",
    "Pour éviter les étiquettes",
    "Vérifier la séparation applicable au support et aux circuits concernés."
  ],
  [
    "7",
    "Un interphone fonctionne en audio mais la porte reste verrouillée. Quelle fonction isoler sur le schéma ?",
    "Commande et alimentation de la gâche",
    "La prise TV",
    "L’éclairage normal",
    "Audio et ouverture peuvent emprunter des fonctions différentes."
  ],
  [
    "7",
    "Un déclencheur manuel incendie est-il un détecteur automatique ?",
    "Non, une personne l’actionne",
    "Oui par détection de fumée",
    "Oui par mesure de chaleur",
    "Le déclenchement manuel est distinct de la détection automatique."
  ],
  [
    "7",
    "Quelle est la première source pour identifier les bornes d’une platine N+1 ?",
    "Notice exacte du système et schéma du dossier",
    "Numéros d’une autre marque",
    "Couleur supposée universelle",
    "Les repères ne sont pas universels."
  ],
  [
    "7",
    "Pourquoi vérifier l’orientation d’un détecteur infrarouge ?",
    "Pour couvrir la zone demandée et limiter les fausses détections",
    "Pour modifier son calibre électrique",
    "Pour remplacer le test fonctionnel",
    "La hauteur, les obstacles et les sources de chaleur comptent."
  ],
  [
    "8",
    "Une LED fonctionne en marche/arrêt mais pas correctement en variation. Que vérifier ?",
    "Compatibilité lampe, variateur et plage de charge",
    "Seulement la couleur des fils",
    "La catégorie du câble réseau",
    "La lampe et le variateur doivent accepter le même mode de variation."
  ],
  [
    "8",
    "Une commande locale fonctionne mais pas la centralisation radio. Quelle piste examiner ?",
    "Association des récepteurs au groupe et portée",
    "Section du PE en premier",
    "Tarif heures creuses",
    "Valider séparément la fonction locale et le scénario collectif."
  ],
  [
    "8",
    "Quel dispositif adapte généralement une commande de chauffage à la température mesurée ?",
    "Thermostat",
    "Minuterie d’escalier",
    "Interphone",
    "Comparer mesure, consigne et demande de chauffage."
  ],
  [
    "8",
    "Quelle donnée permet de choisir une commande de ventilation adaptée ?",
    "Fonctionnement prévu et notice du groupe VMC",
    "Nombre de prises TV",
    "Type de câble du portail",
    "Les commandes et conditions de fonctionnement varient selon le système."
  ],
  [
    "9",
    "Un appareil de 1,5 kW fonctionne à pleine puissance pendant 2 h. Énergie ?",
    "3 kWh",
    "0,75 kWh",
    "3 kW",
    "Énergie = puissance × durée. Les kW expriment une puissance."
  ],
  [
    "9",
    "Que fait un délesteur ?",
    "Suspend temporairement des charges non prioritaires",
    "Produit de l’électricité",
    "Remplace les protections",
    "Il limite les pointes de puissance en suivant une priorité."
  ],
  [
    "9",
    "Une installation photovoltaïque reçoit de la lumière. Une coupure côté réseau garantit-elle la disparition de toute tension continue ?",
    "Non",
    "Oui si le compteur est coupé",
    "Oui si aucune charge ne fonctionne",
    "Des sources multiples peuvent subsister. Respecter les procédures spécialisées."
  ],
  [
    "9",
    "Pourquoi piloter la charge d’un véhicule selon la consommation du bâtiment ?",
    "Adapter la puissance appelée à la capacité disponible",
    "Supprimer le besoin de protections",
    "Augmenter automatiquement la puissance souscrite",
    "Le pilotage de charge gère la puissance simultanée."
  ]
]