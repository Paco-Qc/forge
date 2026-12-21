# Tests de fumée de Forge

Le test `parcours-ecrans` charge tous les fichiers de l'app dans Node avec un faux navigateur, ouvre chaque écran et touche chaque action pour repérer les erreurs.

Lancer depuis la racine du dépôt :

    node tests/run-all.js

Quand tu ajoutes un fichier ext*.js, ajoute-le dans la liste `src` en haut du test et dans index.html.

Le test s'exécute aussi automatiquement à chaque publication (GitHub Actions).
