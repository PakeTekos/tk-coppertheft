# Sprints & Issues: Copper Theft Mini-Game

Ce document détaille le plan de développement technique pour finaliser le mini-jeu. Il est découpé en sprints logiques.

## 🏃 Sprint 1: Core Logic & Game Loop
**Objectif :** Avoir une boucle de jeu fonctionnelle (Start -> Play -> End) sans forcément de win/lose condition complexe, mais avec la structure en place.

### [Issue 101] ✅ Création du GameLogicSystem
- **Description** : Mettre en place la classe `GameLogicSystem` qui orchestre la partie.
- **Tâches** :
  - Créer `Systems/GameLogicSystem.ts`.
  - Définir les états du jeu : `IDLE`, `PLAYING`, `ROUND_WIN`, `GAME_OVER`, `GAME_WIN`.
  - Initialiser ce système dans `MainScene`.

### [Issue 102] ✅ Gestion des Manches (Rounds)
- **Description** : Implémenter la logique de changement de manche.
- **Tâches** :
  - Ajouter un compteur de manches (0/5).
  - Créer une fonction pour démarrer une nouvelle manche.
  - Sélectionner aléatoirement une diode cible (parmi les 6) qui ne soit pas déjà validée (ou réinitialiser si besoin).
  - Appeler `DiodeSystem` pour allumer la diode cible.

### [Issue 103] ✅ Initialisation et Reset
- **Description** : Pouvoir lancer et relancer le jeu proprement.
- **Tâches** :
  - Méthode `startGame()` qui reset les var (score, danger, timer) et lance la manche 1.
  - S'assurer que les inputs (Espace) ne font bouger l'aiguille que si `state === PLAYING`.

---

## 🏃 Sprint 2: Mechanics & Detection
**Objectif :** Le cœur du gameplay : détecter si le joueur est dans la bonne zone et gérer la progression.

### [Issue 201] ✅ Mapping Angle / Valeur
- **Description** : Associer chaque diode (valeur 0-500) à un angle précis de l'aiguille.
- **Tâches** :
  - Définir une const/map `VOLTAGE_ANGLES` : `{ "0": -1.5, "100": -0.9, ... }` (valeurs en radians à calibrer).
  - Définir une tolérance (ex: `±0.15` radians).
  - Créer une fonction utilitaire `isNeedleInTarget(currentAngle, targetValue)` qui retourne true/false.

### [Issue 202] ✅ Système de Progression (Hold Timer)
- **Description** : Le joueur doit *maintenir* la position pour valider.
- **Tâches** :
  - Ajouter `holdTimer` dans `GameLogicSystem`.
  - Dans `update()` :
    - Si `isNeedleInTarget` EST VRAI : Incrémenter `holdTimer`.
    - Si `holdTimer > TARGET_TIME` (ex: 2s) : Déclencher `WinRound()`.
    - Si `isNeedleInTarget` EST FAUX : (Optionnel) Décrémenter doucement ou pauser le timer.

### [Issue 203] ✅ Gestion de l'Échec (Danger)
- **Description** : Punir le joueur s'il est hors zone *pendant* une manche active.
- **Tâches** :
  - Ajouter `dangerLevel` (0 à 100).
  - Dans `update()` :
    - Si `isNeedleInTarget` EST FAUX : Incrémenter `dangerLevel`.
    - Si `isNeedleInTarget` EST VRAI : Décrémenter `dangerLevel` (récupération).
  - Si `dangerLevel >= 100` : Déclencher `GameOver()`.

---

## 🏃 Sprint 3: Feedback, UI & Polish
**Objectif :** Rendre le jeu compréhensible et satisfaisant (Juice).

### [Issue 301] Feedback Visuel "Danger" (Red Screen)
- **Description** : L'écran devient rouge quand le danger augmente.
- **Tâches** :
  - Ajouter un `Graphics` rouge plein écran (alpha 0 par défaut) ou utiliser un filtre PixiJS.
  - Lier `alpha` à `dangerLevel` (ex: 50% danger = 0.5 alpha).
  - Faire clignoter si critique (>80%).

### [Issue 302] Feedback de Validation (Succès)
- **Description** : Montrer clairement qu'une étape est validée.
- **Tâches** :
  - Quand une manche est gagnée : faire clignoter la diode en vert (ou autre effet) avant de passer à la suivante.
  - Jouer un son (si système audio dispo).
  - Petit "bump" ou effet sur l'aiguille.

### [Issue 303] Conditions de Fin (Win/Lose)
- **Description** : Gérer la fin de partie.
- **Tâches** :
  - **Lose** : Tout arrêter, afficher "ECHEC", envoyer callback au client (LUA).
  - **Win** : Quand 5 manches finies, afficher "SUCCES", envoyer callback au client (LUA).

### [Issue 304] Calibration & Tuning
- **Description** : Ajuster les constantes pour le fun.
- **Tâches** :
  - Tester la gravité `downwardGravity` et la force `upwardVelocity`.
  - Ajuster la tolérance des angles (trop dur ? trop facile ?).
  - Ajuster la vitesse de montée du `dangerLevel`.
