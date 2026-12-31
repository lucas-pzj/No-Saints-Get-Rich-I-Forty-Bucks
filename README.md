# No Saints Get Rich I — Forty Bucks

## Premier soir à Miraluz · Prototype 0.27

Jayley Parker descend du car avec un sac de sport et 40 dollars. Pour tester le quartier de la gare sur ordinateur, lance cette commande à la racine du dépôt avec Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Ouvre [le jeu dans ton navigateur](http://127.0.0.1:8080/). Le dossier `dist` contient déjà le jeu compilé. Sur téléphone, le mode paysage offre plus de place pour tourner la caméra.

- **Jouer à Miraluz** commence à la gare. Lors du premier appel, un souvenir te permet de choisir ce que Jayley a raconté à sa mère.
- **Depuis le prologue** commence chez les Parker. La réponse donnée au téléphone dans la cuisine est reprise à Miraluz.
- **Voir la 3D** lance une visite vidéo de sept pièces, sans son. **Voir la conduite** passe à la séquence de 17,5 secondes avec les vues extérieure et capot.
- **Continuer** reprend la partie du navigateur. Une nouvelle partie remplace la précédente après confirmation. Les sauvegardes restent sur l’appareil utilisé. Selon le navigateur, les fichiers hors ligne et la navigation privée peuvent limiter la sauvegarde.

## Quai du Phare · V0.27

[Capture du moteur web](docs/Calderhook-027.jpg)

Choisis **Le quai** sur le titre ou **Quai du Phare** au bureau de Port Calderhook. Cette promenade libre au couchant est une scène distincte. Retour au jeu ouvre le titre, puis Continuer reprend la campagne. Les déplacements du quai ne modifient ni les missions ni la sauvegarde.

- Au clavier, ZQSD ou les flèches pour marcher, Maj pour courir. Glisse pour tourner la caméra.
- Sur téléphone, utilise le stick à gauche, le bouton Courir à droite et glisse sur le décor pour regarder autour de toi.
- La géométrie commune comprend le pont, le phare, les façades, les arbres et les bateaux. Le moteur web ajoute un ciel animé, des reflets calculés à résolution réduite, des ombres, des halos et un étalonnage.
- [Scène de physique pour Godot 4.8](godot/LISEZ-MOI.md) avec Terrain3D, FastNoiseLite, Jolt et Effekseer. La pile de caisses et le souffle sont limités à cette scène.

## À pied dans les étages · V0.26

[Quatre vues du jeu dans la banque, l’hôtel et la salle d’arcade](docs/escaliers-v026.jpg)

Dans les 19 bâtiments à plusieurs niveaux, ouvre **Pièces → Escalier** ou utilise R. Les 46 étages sont reliés par deux volées de dix marches chacun. Le passage entre la salle et la cage d’escalier se fait par une porte. La montée et la descente sont continues entre les paliers.

- Déplace Jayley au joystick ou au clavier. Sur le palier, approche de la porte et appuie sur **Entrer**. Au rez-de-chaussée, elle donne sur la salle principale.
- Dans l’escalier, ouvre **Pièces** et choisis une destination pour marcher automatiquement. Reprends la main au joystick à tout moment. La reprise de partie conserve la position sur les marches, puis tu peux relancer le guidage.
- Utilise **Vue** ou V pour changer de caméra. **Sortir** te ramène dans la rue. Pour aller vite, sélectionne directement une salle depuis une autre salle. La chambre 12 exige toujours sa clé.

### Méthode graphique à chaque mise à jour

1. Réutiliser les objets répétitifs par instanciation et mesurer les coûts de rendu.
2. Choisir les matières PBR et adapter le relief et la rugosité aux surfaces.
3. Vérifier les reflets. Dans les escaliers, le métal reflète un environnement simplifié et fixe.
4. Contrôler les halos autour des sources lumineuses et la lisibilité des panneaux.
5. Adapter la diffusion de la lumière. Des faisceaux translucides simulent la brume près des fenêtres.
6. Vérifier l’étalonnage et comparer les vues du moteur en conservant la lisibilité des parcours.

Lancer les tests de déplacement et de reprise, contrôler les trois caméras et mesurer la fluidité sur appareil réel dès que disponible.

## Lumières de Miraluz · V0.25

[Comparatif en jeu, V0.24 à gauche et V0.25 à droite](docs/miraluz-v025.jpg). Les vues montrent la même rue sous la pluie et de nuit, puis Banco Velora, La Perla et la salle d’arcade. Les vidéos du menu montrent toujours les versions précédentes.

1. Les guirlandes de l’avenue réutilisent les mêmes maillages. Au motel, chez Maréa et au diner, les 160 dalles de chaque pièce sont dessinées en un seul appel.
2. Les 98 pièces utilisent des textures procédurales de relief et de rugosité pour le bois ou la pierre.
3. Les sols reflètent la scène en perspective. La vue en plan désactive ces reflets. La chaussée reflète davantage les feux quand la pluie s’intensifie.
4. Un halo extrait les zones lumineuses à résolution réduite.
5. Les lampadaires de l’avenue simulent la diffusion dans la brume avec des cônes translucides qui réagissent à la météo.
6. L’étalonnage refroidit les ombres et réchauffe les hautes lumières.

Sur écran tactile, les reflets peuvent être réutilisés une image sur deux quand la caméra bouge peu. Le mode plan de secours reste disponible sans WebGL.

### Suite des travaux sur les intérieurs

Conserver les 26 entrées et les 98 pièces existantes. Diversifier les plans et le mobilier, apporter des matériaux aux murs et aux objets, retravailler les éclairages locaux, animer les occupants, puis étendre les rues accessibles. Contrôler les collisions, les sauvegardes et la fluidité sur téléphone à chaque étape.

## Étages et arrière-salles · V0.24

Les 26 bâtiments de la zone jouable ont chacun une salle principale et une annexe au rez-de-chaussée. Les 46 étages repérés sur les façades ont chacun une pièce visitable. Ce décompte inclut les trois logements de la V0.23 et porte le total à **98 pièces**. La maison du prologue et le ring restent à part.

### Essai rapide depuis la gare

1. Dans **Carnet → Intérieurs**, choisis la gare routière et rejoins la porte à pied.
2. Appuie sur **Entrer**, puis **Pièces** ou **R**. Sélectionne **Tri des bagages**. Jayley marche jusqu’à la porte latérale, qui coulisse avant le changement de salle.
3. Utilise **Y aller** ou déplace-toi jusqu’au repère, puis actionne le convoyeur. **Vue** ou **V** change la caméra. En vue subjective, glisse sur l’écran pour regarder autour de toi.
4. Retourne à la salle principale avec **Pièces**, ou va directement dans la rue avec **Sortir** ou **F**. Tu peux interrompre le trajet avant de franchir la porte.

| Adresse | Niveau | À découvrir |
| --- | --- | --- |
| Bluebird | RDC | La cuisine et les plaques de cuisson |
| Calle 8 Motor | RDC | Le pont élévateur et sa voiture |
| Santa Luz | 1 | Le sac de frappe de la salle de préparation |
| Ciné Miramar | 2 | Les deux bobines du projecteur |
| Florista | 2 | La brumisation dans la serre |
| Banco Velora | 6 | Le télescope de l’observatoire |

Le carnet compte les pièces explorées par adresse. La sauvegarde retient aussi la pièce actuelle et les appareils laissés en marche. Les anciennes sauvegardes conservent leurs adresses visitées. Une clé est toujours nécessaire pour accéder à la chambre 12 du motel.

Les annexes se chargent une à une. Le guidage utilise les dimensions des meubles pour contourner les obstacles. Les plans et le mobilier sont modulaires. La porte déclenche un changement de scène, sans cage d’escalier continue. Les décors au-delà des routes et des haltes restent hors de la zone jouable. La 3D interactive exige WebGL. En mode plan, les services restent accessibles depuis la rue.

[Douze captures du jeu](docs/etages-v024.jpg) · [Visite vidéo de 15,75 s](dist/art/etages.mp4)

## Les intérieurs de Santa Velora · V0.23

Dans le carnet, ouvre **Intérieurs** pour retrouver les 26 adresses par distance. Une coche indique celles que tu as déjà visitées. Rejoins le repère à pied et touche **Entrer**. Le jeu garde ta position dans la rue pour le retour.

- **Déplacement** — utilise le stick, ZQSD ou les flèches. Dans les vues extérieures au personnage, tu peux aussi toucher le sol. **Y aller** te guide au comptoir. Appuie de nouveau sur le bouton d’action ou sur **E** une fois sur place.
- **Caméra** — **Vue** ou **V** alterne entre la caméra derrière Jayley, la vue à la première personne et la vue du dessus. En vue subjective, glisse sur la droite de l’écran pour regarder autour de toi.
- **Logements** — au Palmera, prends la chambre pour 24 $ et monte avec la clé n° 12. Le bureau permet de dormir, de se changer ou de retourner à la réception. La suite 305 de l’Hotel Rosa et l’appartement témoin de Los Arcos se visitent depuis leurs réceptions.
- **Retour** — **Sortir** ou **F** ramène Jayley dans la rue. La partie enregistre la pièce, la position, la caméra et les bâtiments visités. Les anciennes sauvegardes commencent avec un carnet de visites vide, sauf si Jayley se trouvait déjà dans un commerce.

| Secteur | Adresses ouvertes |
| --- | --- |
| Front de mer | Gare routière, Palmera, Maréa, Bluebird, La Perla, Casa del Sol, Ciné Miramar |
| Las Flores | Hotel Rosa, Lola, Café Norte, marché, Florista, Los Arcos, Panadería, Correos |
| Santa Luz | Boxe, Radio Sol, Banco Velora, Calle 8 Motor, Lavandería 24, Salón Estrella, Foto Sol |
| Routes de l’île | Port Calderhook, Copperhay, Lake Aldercrest, Doraluna Beach |

Le guichet de la banque et les distributeurs utilisent le même compte. La salle de boxe donne accès au ring, le cinéma diffuse le court extrait de conduite du jeu et la salle d’arcade propose un jeu de mémoire. À la gare et dans les quatre haltes, rejoins le guichet pour prendre le car.

Ce premier aménagement couvre les 26 bâtiments accessibles à pied et trois logements, soit 29 espaces. La maison du prologue et le ring restent des scènes séparées. La V0.24 complète cette première série en ouvrant les étages et les arrière-salles. Les entrées et les changements d’étage passent par une transition. Les pièces utilisent des modules de mobilier et des plans communs. Les nouvelles scènes 3D se chargent à la demande. Le mode plan de secours conserve les services à la porte.

[Voir les 29 espaces et trois vues à hauteur des yeux](docs/interieurs-v023.jpg)

## Les carrefours de Miraluz · V0.22

Depuis la gare, suis l’avenue en direction du motel. Au premier passage piéton, observe les voitures qui traversent la rue devant toi. Six carrefours du front de mer, de Las Flores et de Santa Luz utilisent des feux décalés. Chaque cycle dure 24 secondes. Après l’orange, les deux axes restent au rouge pendant deux secondes pour laisser le carrefour se dégager.

Les seize voitures de circulation suivent des voies fixes dans les deux sens. Elles freinent à l’approche d’un feu ou d’une file et laissent passer Jayley à pied. Leurs feux stop s’allument au freinage. Jayley garde le contrôle de sa voiture aux intersections. Les feux reprennent leur cycle au chargement, tandis que les voitures de circulation sont replacées sur leurs voies.

![Quatre vues en jeu des feux du front de mer, de Las Flores et de Santa Luz](docs/circulation-v022.jpg)

## Au volant · V0.21

Monte dans une voiture en 3D. Depuis la vue extérieure, touche deux fois l’icône caméra ou appuie deux fois sur **V** pour passer par le capot et t’installer derrière le volant. Une pression de plus rétablit la vue extérieure. En marche arrière, la caméra reprend du recul. Une sauvegarde dans la voiture conserve la vue choisie.

Les huit véhicules jouables partagent un tableau de bord analogique. À gauche, le compteur indique la vitesse en km/h. À droite, le compte-tours indique les milliers de tours par minute. Les essuie-glaces s’activent sous la pluie. Les carrosseries ont reçu de nouvelles calandres et des détails de capot, de coffre et de pare-chocs.

![Rendus 3D sans interface en format paysage, de jour, sous la pluie, de nuit et en vue extérieure](docs/conduite-v021.jpg)

## Miraluz après la tombée du jour · V0.20

Dans **Pause → Attendre**, sélectionne **Nuit** ou **Prochaine averse**. Observe les vitrines près de la gare, puis traverse Las Flores jusqu’à Santa Luz. La lumière des commerces et des lampadaires colore le trottoir, les murs et la tenue de Jayley. Les fenêtres des étages ont des stores, des rideaux et des éclairages différents.

Les avenues ont désormais leurs propres traces de pneus, bordures et zones humides. Les passages piétons portent des marques d’usure. La carte d’éclairage de la ville occupe 448 Kio et se calcule au chargement.

![Quatre vues du moteur 3D de Miraluz sans interface, avec les réglages mobiles](docs/miraluz-v020.jpg)

## Dans les rues de Miraluz · V0.19

Au début d’une partie en 3D, avance vers June et Mae devant la gare. Une dispute éclate sur le trottoir. Approche-toi, puis touche **Intervenir** ou appuie sur **T**. Tu peux calmer le jeu ou écouter la suite. Les dialogues sont sous-titrés. Les autres passants peuvent aussi se disputer quand leurs chemins se croisent.

Après une collision ou un vol de voiture, les passants à moins de 18 m qui voient la scène peuvent donner l’alerte. Le nom du témoin apparaît pendant les 2,5 secondes qui précèdent le départ de la patrouille. Les automobilistes peuvent toujours signaler un incident directement. Un braquage déclenche l’alarme du commerce et fait fuir les passants proches.

Le signalement en cours reste enregistré dans la sauvegarde. Les déplacements et les discussions de rue reprennent à leur position initiale au chargement.

## Braquages et poursuites · V0.18

En 3D, entre à pied dans un commerce et rejoins le comptoir. Appuie sur **Braquer…** ou sur **T**, puis confirme. Tu peux renoncer sans conséquence avant la confirmation.

| Commerce | Employé | Ouverture de la caisse | Butin |
|---|---|---:|---:|
| Diner Bluebird | Dot | 3 s | 7 $ |
| Disques Maréa | Inés | 4 s | 10 $ |
| Motel Palmera | Raúl | 5 s | 14 $ |

Pendant que le vendeur ouvre le tiroir, **Fuir sans butin** déclenche une recherche à une étoile. Si tu attends, Jayley sort automatiquement avec le butin et deux étoiles. Sème la police pour toucher l’argent. Une arrestation te coûte 30 minutes en jeu et le butin en cours. Tu gardes tes économies et tes missions.

La caisse reste vide trois heures en jeu après chaque tentative confirmée. Les services habituels du commerce restent accessibles. La sauvegarde enregistre le compte à rebours, la poursuite et le délai de chaque caisse.

## Lola et garde-robe · V0.17

À Miraluz, ouvre **Pause → Ma garde-robe → Repérer Lola**. À Las Flores, approche-toi à pied de la vitrine à rayures et choisis **Essayer**.

Tourne Jayley avec les flèches et combine les coloris des trois pièces. Le débardeur coûte 3 $, le jean 5 $ et les baskets 4 $ par nouveau coloris. Les coupes restent celles du modèle initial. Les 64 combinaisons incluent la tenue de départ. L’essayage 3D nécessite WebGL.

**Acheter et porter** débite uniquement les nouveautés. Les 24 $ de la chambre restent réservés avant la première nuit. **Annuler** laisse ta tenue et ton argent intacts. Pour remettre une pièce depuis la rue, ouvre **Pause → Ma garde-robe**. Les achats et la tenue portée sont enregistrés avec ta partie.

## Petits boulots et banque · V0.16

À Miraluz, ouvre **Pause → Petits boulots** ou **Carnet → Boulots**. Choisis un service et descends du véhicule pour interagir à chaque repère.

- **Au bon quai** rapporte 4 $ pour quatre valises à la gare. Vérifie le tableau des départs à chaque service.
- **Service du soir** rapporte 9 $ pour la livraison des repas du Bluebird au motel puis à la salle de boxe.
- **Le dernier ferry** rapporte 15 $ pour transporter des pièces de Calle 8 Motor à Port Calderhook.

Chaque service est rejouable. La progression se sauvegarde à chaque étape. Un abandon annule la paie de ce service et rétablit le guidage de l’histoire.

**Pause → Compte et distributeurs** affiche les six dernières opérations de banque et de paie. Choisis la gare ou Santa Luz pour placer un repère. Les dépôts et les retraits sont gratuits. Les commerces prennent les espèces et Jayley garde 24 $ en poche pour sa première nuit.

## Calle 8 Motor et garage personnel · V0.15

Ouvre **Pause → Mon garage → Repérer Calle 8 Motor**. À Santa Luz, rejoins le repère à pied et sélectionne **Voir les voitures**. La concession propose trois occasions du parc de Miraluz.

| Modèle | Prix de jeu |
| --- | ---: |
| Marino | 10 $ |
| Altair | 14 $ |
| Vela GT | 18 $ |

Les 24 $ de la chambre sont réservés jusqu’à la location au Palmera. La peinture de la carrosserie et du toit est incluse. En 3D, tourne la voiture pour voir le résultat avant de valider. Le mode plan conserve les choix de couleur sans aperçu 3D.

Les voitures sont livrées sur les places à côté de la concession. Si toutes sont occupées, la commande est annulée sans débit. Les clés permettent de reprendre le véhicule acheté sans signalement pour vol. Les collisions restent soumises aux règles habituelles.

**Mon garage** est un menu de gestion. Il indique l’état, les couleurs et la position des voitures. À pied, choisis une voiture pour rejoindre sa portière. Retourne chez Calle 8 pour la rappeler et la repeindre gratuitement. Le rappel conserve les dégâts. Pour la réparer, utilise le dépannage.

## Conduite et dépannage · V0.14

Le pourcentage sous le compteur indique l’état du véhicule. Les chocs contre les voitures et les obstacles fixes peuvent déformer l’avant, l’arrière ou les flancs. Les frottements légers font moins de dégâts. Chaque voiture utilisable conserve son état après stationnement et sauvegarde. Les anciennes sauvegardes démarrent avec des voitures intactes.

- La pluie et l’humidité résiduelle allongent le freinage et augmentent la glisse en virage. L’adhérence revient progressivement avec le séchage.
- Les dégâts réduisent la puissance et la vitesse maximale. À 40 % d’état ou moins, le moteur fume. À 0 %, il s’arrête.
- Au volant, ouvre **Pause → Diagnostic et dépannage**. Pour réparer la voiture, arrête-toi hors poursuite. L’intervention prend 30 minutes dans le jeu et ne coûte rien. Replacer le véhicule conserve ses dégâts.

Les déformations sont visuelles. Les collisions utilisent toujours le gabarit d’origine. Les essais de freinage simulés à 50,4 km/h sur une route dégagée donnent 9,36 m sur sol sec et 13,55 m sous la pluie à 24, 60 et 120 images par seconde.

## Jour, nuit et pluie · V0.13

En exploration, une seconde réelle représente une minute de jeu. Une journée complète dure donc 24 minutes, hors pauses et sauts temporels. La partie à Miraluz commence à 18 h 32, au crépuscule.

À pied ou en voiture à l’arrêt, hors poursuite, ouvre **Pause → Attendre** pour choisir l’aube, midi, le coucher du soleil, la nuit ou la prochaine averse. L’horloge avance jusqu’à la prochaine occurrence, y compris le lendemain. Les trajets en car et les interpellations font aussi évoluer la lumière et le temps.

Les averses reviennent toutes les six heures de jeu. Le ciel se couvre, puis la pluie tombe et la chaussée sèche progressivement. En 3D, les lampadaires du front de mer et les phares de la voiture éclairent le sol. Active le son pour entendre la pluie à l’extérieur. Les intérieurs restent secs.

La météo dépend de l’heure sauvegardée. Elle modifie la visibilité et le rendu de la route. Depuis la V0.14, elle agit aussi sur la conduite.

## Police de Miraluz · V0.12

Deux voitures sont en libre accès. Pour les six voitures privées, **Conduire** propose le vol, une voiture autorisée accessible ou l’annulation. Le signalement se déclenche au démarrage ou lors d’un choc violent contre un véhicule ou un obstacle fixe. Un passant ou un conducteur doit se trouver à moins de 18 m avec une vue dégagée. En mode plan, seuls les conducteurs servent de témoins. Les duels amicaux restent sans conséquence.

- La première étoile déclenche une patrouille. Les incidents supplémentaires signalés ou vus par la police peuvent porter le niveau à trois étoiles. La patrouille gagne en vitesse et en portée de détection.
- Sur le radar, **P** indique la voiture et **!** l’agent à pied. La patrouille rejoint la dernière position connue. Si elle perd Jayley de vue pendant 8, 10 ou 12 secondes selon le niveau, la recherche prend fin.
- À proximité immédiate, le compteur d’interpellation monte jusqu’à trois secondes. En voiture, il faut être presque à l’arrêt. À pied, l’agent doit rejoindre Jayley. Une interpellation avance l’heure du jeu de 30 minutes sans enlever d’argent, d’objet ni de progression de mission.
- Les interactions commerciales, les défis et le repositionnement de la voiture sont suspendus pendant la poursuite. Sauvegarder et continuer conserve le niveau de recherche.

Les tests simulent les huit points de départ, une interpellation à pied et la fuite sur la route du port sans circulation à 24 et 60 images par seconde.

## Duels dans Miraluz · V0.11

À pied en mode 3D, arrête le guidage et approche un passant. Choisis **Parler** (T), puis **Défi amical**. Le bouton apparaît quand la position du passant est accessible et que les deux personnages ont assez de place. Si besoin, écarte-toi un peu et réessaie.

Jayley porte les gants rouges. Il fait face à son adversaire automatiquement. Le stick à gauche ou les flèches permettent de tourner autour de lui et de régler la distance. Les quatre commandes du ring restent disponibles. Les directs ont plus de portée que les crochets. Un obstacle entre les deux personnages empêche le coup de toucher.

Le défi dure au plus 45 secondes. Les autres passants à proximité s’écartent. Quitte depuis la pause ou éloigne-toi de plus de sept mètres pour annuler le duel. Les duels terminés ont un bilan séparé de celui du ring. Aucune mise, aucune perte de colis. Une sauvegarde ne reprend pas un échange en cours.

## Boxe Santa Luz · V0.10

En 3D, ouvre la pause en ville, choisis **Repérer la salle de boxe**, puis rends-toi à pied au repère. Si le coach doit te remettre la cassette de « Avant le direct », récupère-la avant de lui reparler.

Le ring utilise des personnages 3D simplifiés et un cadrage latéral. Les appuis sont fixes. Les échanges se jouent au timing, avec les mêmes gestes en entraînement et en match.

| Touche | Geste |
| --- | --- |
| J | Direct. Appuie deux fois pour enchaîner le jab et le droit. |
| I | Crochet. Après deux directs, il termine le combo. |
| K | Maintiens la garde. Relâche pour riposter. |
| L | Esquive au signal orange pour ouvrir une fenêtre de contre. |
| P | Temps mort |

Sur téléphone, utilise les boutons du ring. La barre jaune représente le souffle. Un combat dure 45 secondes au maximum. À la limite, le boxeur à qui il reste le plus de vie remporte le match. Le bilan et la réussite des exercices sont sauvegardés à la fin. Quitter en cours de match annule le round.

## Les habitants de Miraluz · V0.9

À pied en 3D, approche-toi d’un passant et utilise **Parler** ou **T**. Les quinze passants ont chacun une adresse à conseiller. Choisis de la marquer dans le carnet ou de conserver ton trajet. Les habitants rencontrés reconnaissent Jayley au prochain échange. Le guidage automatique doit être arrêté pour discuter.

Raúl tient la réception du Palmera, Dot le comptoir du Bluebird et Inés celui de Maréa. Sur place, **E** ou le bouton portant leur nom ouvre le dialogue.

### La dernière bobine

Après « Avant le direct », retrouve Tomás au quai des Pélicans. Si la mission de Radio Sol était déjà terminée dans ta sauvegarde, sélectionne le quai dans le carnet. Passe à la gare, présente le ticket au chauffeur et retourne au quai. Les deux fins donnent des souvenirs différents dans le carnet. La photo est un objet textuel. Cette mission reste jouable en mode plan.

## Les premiers intérieurs · V0.8

En 3D, approche-toi à pied du motel Palmera, du Bluebird ou de Disques Maréa, puis choisis **Entrer**. La vue plongeante reste disponible avec **Vue** ou **V**. Déplace Jayley au joystick ou avec les flèches. **Y aller** le guide au comptoir. Appuie de nouveau sur **E** ou sur le bouton du comptoir pour lancer le dialogue. **Sortir** ou **F** ramène Jayley devant la porte.

La sauvegarde inclut la position dans chaque commerce. En mode plan, les services restent accessibles depuis la rue. Depuis la V0.23, la chambre 12 se visite aussi après le paiement à la réception.

## Les routes de Santa Velora · V0.7

Ouvre le carnet avec **M** ou **C**, puis sélectionne **Île**. Depuis Miraluz, la route du port dessert Port Calderhook, Copperhay et Lake Aldercrest. Le viaduc à l’est mène à Doraluna Beach. Ces deux axes représentent environ 1,4 km de route au total. Les alentours hors des routes et des haltes restent du décor.

- À pied, choisis une halte puis **Y aller**. En voiture, suis le tracé et descends près du guichet.
- Sélectionne **Voir la halte** sur place pour faire tamponner ton carnet. La progression et le repère sont sauvegardés.
- À la gare ou à une halte, le pass Velora coûte 10 $ une seule fois. Un ticket acheté en V0.6 est déjà valable. Le car avance l’horloge et laisse le véhicule sur place. Pour changer de ligne, repasse par Miraluz.

Les tests V0.7 couvrent le pass, les quatre allers-retours en car, les demi-tours en voiture sans trafic à 24 et 60 images par seconde et la reprise de partie sur la route.

## Miraluz Est · V0.6

![Jayley face au marché Las Flores dans le moteur 3D](docs/las-flores.jpg)

Les deux rues transversales du front de mer continuent vers l’est. La zone s’étend désormais sur environ 189 m d’ouest en est, contre 62 m en V0.5. Le carnet affiche les neuf adresses. Le tracé jaune suit les rues en voiture et mène à pied jusqu’au lieu choisi. La dernière portion est à parcourir à pied.

### Avant le direct

Une fois payé chez Inés, ouvre le carnet et choisis **Marché Las Flores**. Rosa te propose une course à 15 $. Récupère une cassette à la salle de boxe de Santa Luz et livre-la au studio de Radio Sol. Les étapes sont sauvegardées dans ton navigateur. La course est facultative et peut être terminée après chacune des deux variantes du travail chez Inés.

En V0.6, les dialogues se jouaient au seuil des bâtiments. Depuis la V0.23, le coach accueille Jayley dans la salle. Le bouton **Voir la 3D** conserve le film de conduite de la V0.5.

## Première sortie en voiture

Depuis la gare, choisis **Conduire**. Jayley rejoint la voiture garée la plus proche dont une portière est accessible. Pour prendre un autre véhicule, approche-toi de celui qui t’intéresse avant de lancer la commande. Huit voitures sont utilisables. Le car et les voitures en circulation restent hors de ton contrôle.

| Action | Téléphone | Clavier |
| --- | --- | --- |
| Monter ou descendre | Conduire ou Sortir | F |
| Accélérer | Maintenir Gaz | Z, W ou ↑ |
| Braquer | Flèches de gauche et de droite | Q ou A, D ou ← et → |
| Freiner puis reculer | Maintenir Frein après l’arrêt | Maintenir S ou ↓ |
| Frein à main | Frein à main | Espace |
| Vue extérieure, capot ou conducteur | Icône caméra | V |
| Regarder autour du véhicule | Glisser sur la rue en vue extérieure | Glisser avec la souris |
| Choisir une destination | Carnet | M |

Commence par accélérer sans braquer. Une aide aligne la voiture dans sa voie à la sortie du stationnement. Tu reprends le contrôle de la direction dès que tu braques. Les rapports passent automatiquement. Regarde le compteur pour vérifier la vitesse et le rapport engagé. Le R indique la marche arrière.

Pour longer le quai, pars de la gare vers le motel. Ralentis à l’approche du second carrefour, tourne à gauche puis de nouveau à gauche derrière le motel. La rue qui longe le port te ramène au premier carrefour. L’autre boucle passe derrière le diner. Les barrières au bout du boulevard marquent les limites du quartier actuel.

**Sortir** immobilise la voiture et choisit un côté libre. Si tu es coincé, ouvre Pause et choisis **Replacer la voiture**. Les missions se poursuivent à pied. La sauvegarde retient le véhicule utilisé, la position des voitures et le compteur de trajet. Au rechargement, la voiture reprend à l’arrêt. Les collisions ralentissent ou arrêtent le véhicule, sans déformation de carrosserie ni système de dégâts.

## Déplacements à pied

Jayley prend de l’élan, freine et s’incline dans les virages. Les semelles cherchent le sol, les genoux fléchissent à la réception et le sac suit les mouvements du corps. Pendant la livraison, Jayley garde le paquet de disques contre lui. Le trottoir, la chaussée et le sol de la maison ont chacun leur bruit de pas.

Pour tester le franchissement, pars de la gare et longe le trottoir en direction du motel. Au premier banc en bois, tourne Jayley vers l’assise à environ un mètre du banc. Appuie sur **Franchir** ou **Espace**. Le saut est disponible dehors. Face au côté long d’un banc, Jayley peut passer par-dessus si la réception est libre. Les autres obstacles restent solides. Si tu sautes pendant un trajet guidé, tu reprends la main.

Le guidage et les déplacements manuels partagent le même moteur de déplacement. En contrôle manuel, les véhicules en circulation bloquent aussi le passage. Le guidage suit le plan des obstacles fixes. Une sauvegarde reprise après une interruption en plein saut repart du dernier appui enregistré.

## Le quartier

En sortant de la gare, suis Ocean Drive jusqu’au Palmera. Au carrefour, tourne la caméra vers la chaussée pour voir les reflets des néons sur l’eau. Les voitures, les vitrines, les passants, les palmiers et les façades ont été retravaillés. Le plan du quartier est conservé. Le quai offre une vue sur la marina et le pont.

La sauvegarde web des versions 0.2, 0.3, 0.4 et 0.5 reste compatible sur le même site, dans le même navigateur et sur le même appareil. Sur les appareils tactiles, la résolution s’adapte en cas de ralentissements prolongés.

## Jouer

Déplace Jayley avec le stick à gauche ou les touches ZQSD, WASD ou fléchées. Glisse sur le décor pour tourner la caméra. La molette règle le zoom. Touche le coureur ou maintiens Maj pour courir. Dehors, touche Sauter ou appuie sur Espace. Le bouton devient Franchir face à un banc accessible.

Le bouton Y aller lance le guidage jusqu’au repère. Tu peux reprendre la main à tout moment. Une fois sur place, touche le bouton d’action ou utilise E. Tu peux aussi cliquer au sol dans la maison. Les dialogues attendent ton choix.

Le plan et le carnet sont accessibles avec M ou l’icône du carnet. Touche une adresse pour changer de destination. Échap ouvre la pause. La musique originale et les bruitages s’activent avec le haut-parleur du menu ou dans Pause.

## L’extrait

L’accueil propose une illustration de référence. Le quartier utilise le personnage V8 et une scène Three.js avec circulation et passants. La maison conserve la vue en plongée. En l’absence de WebGL, le plan est jouable depuis le début et donne accès aux mêmes choix et interactions.

À Miraluz, l’exploration couvre le front de mer, Las Flores et Santa Luz. Les enseignes, les tarifs et les deux services chez le disquaire sont des propositions pour cette version. Les vitrines combinent des fonds illustrés et des reflets calculés en jeu. Les autres commerces fonctionnent encore au seuil. Les voiliers font partie du décor. Les quartiers lointains restent à développer. Les dialogues sont écrits et le doublage reste à faire.

## Code

Pour modifier la version web, installer Node.js et lancer `npm install`, `npm test` puis `npm run build`. Le moteur et les images sont locaux. Les tests couvrent les itinéraires guidés, les trois branches du prologue et les deux modes de travail. Le test de déplacement vérifie aussi la gravité, les collisions, les appuis et le passage au-dessus d’un banc sur le maillage de Jayley. Un autre test vérifie les huit voitures, une boucle de chaque côté du boulevard, le passage de la conduite à la marche, le freinage, les collisions et la compatibilité des sauvegardes. Les tests de la V0.6 contrôlent aussi les deux branches de la course, les itinéraires et une boucle de 434 m en voiture sans trafic à 24 et 60 images par seconde. Ces mesures en simulation ne constituent pas une mesure de fluidité sur téléphone.

Les sources des éléments graphiques et des vêtements sont indiquées dans dist/Credits.txt. Les licences de Three.js et des polices sont fournies dans dist.
