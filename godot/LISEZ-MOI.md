# Port Calderhook · Quai du Phare

Depuis une copie GitHub, lance `python3 godot/prepare.py` à la racine avant la première ouverture. Cette étape est déjà faite dans le ZIP livré avec les extensions.

Décompresse le dossier. Dans Godot 4.8 Standard, importe le fichier project.godot et laisse finir l’import des textures et des extensions. Lance le projet avec F5. La scène est construite au lancement. Les binaires fournis ciblent les ordinateurs Linux, macOS et Windows.

ZQSD déplace Jayley. La souris oriente la caméra. Maj permet de courir. Approche de la pile, pousse les caisses puis appuie sur E pour déclencher un souffle et un effet de particules devant Jayley. R remet les caisses en place. Échap libère le curseur. Clique dans la fenêtre pour le reprendre.

Cette scène de physique indépendante partage la géométrie du quai avec la balade web. La campagne et ses sauvegardes restent dans le navigateur. Les reflets de l’eau, les effets de caméra et le ciel du navigateur ont un rendu distinct.

## Sources et crédits

- Quai.tscn et Quai.gd construisent la scène, les collisions Jolt, la caméra et le test. Le terrain utilise Terrain3D et FastNoiseLite.
- harbour.json est généré par harbour.mjs dans le dépôt du jeu. Jayley-V8.glb et ses textures viennent du même projet. Voir Credits.txt.
- Terrain3D v1.1.0-stable, https://github.com/TokisanGames/Terrain3D. Licence dans addons/terrain_3d. Le curseur de l’éditeur utilise la taille par défaut si Godot ne fournit pas son réglage. Les exemples sont conservés dans demo et exclus du chargement par .gdignore.
- EffekseerForGodot4 1.80.5.1, https://github.com/effekseer/EffekseerForGodot4. Effet de démonstration Simple_Turbulence_Fireworks et textures Particle01 et Particle02 du dossier Demo/effects/samples, révision 8706d2917c2487efac3a4943c16a10dfcfc5b127. Voir Effekseer-LICENSE.txt.
- Les répertoires .godot sont régénérés localement. Le projet utilise les extensions natives fournies dans addons. Aucune clé API nécessaire.

## Test après import

`godot --headless --fixed-fps 60 --quit-after 260 -- --test`

La console doit confirmer le contact, quatre régions et le mouvement d’au moins dix caisses. Le test sans affichage vérifie la simulation et le chargement de l’effet. Il ne valide pas le rendu graphique des extensions.
