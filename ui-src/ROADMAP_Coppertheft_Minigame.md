# Roadmap & Overview: Copper Theft Mini-Game

## Global Overview (How it works)
Le mini-jeu est construit sur une architecture **ECS (Entity-Component-System)** via le framework interne `@engine`.
- **Entities** : Les objets du jeu (Aiguille, Diodes, Background). Ils ne contiennent que des données (Components).
- **Components** : Données pures (Position, Graphique, Physique, État de la diode).
- **Systems** : Logique métier qui tourne à chaque frame (Update).


### Flux de Données Actuel
1.  `MainScene` initialise les entités (Background, Voltmètre, Diodes).
2.  `VoltmeterSystem` écoute l'input (Espace) et applique une force physique sur l'aiguille.
3.  `DiodeSystem` permet de changer l'état visuel d'une diode (On/Off) via `setDiode(val, index, state)`.

---

## ✅ Ce qui est fait (Done)
*   **Structure de la Scène** : Initialisation de la scène `MainScene` avec les systèmes requis.
*   **Visuel (Assets & Rendu)** :
    *   Chargement et affichage du Background.
    *   Affichage des Labels de tension (0 - 500).
    *   Affichage du Voltmètre (Fond + Aiguille).
    *   Affichage des 6 Diodes (éteintes par défaut).
*   **Physique de l'Aiguille** :
    *   Mouvement fluide avec l'input Espace (montée).
    *   Gravité simulée (descente).
    *   Limites angulaires (-90° à +90°).
*   **Gestion des Diodes** :
    *   Système prêt à allumer/éteindre une diode spécifique.

---

## 🚧 Ce qu'il reste à faire (To Do)

### 1. Game Manager / Logic System (Priorité 1)
Créer un `GameLogicSystem` (ou étendre `VoltmeterSystem`) pour gérer la boucle de jeu.
-   [ ] **État du Jeu** : Gérer les états `WAITING`, `PLAYING`, `WIN`, `LOSE`.
-   [ ] **Sélection Aléatoire** : Choisir une diode cible aléatoire (parmi les 6) pour chaque manche.
-   [ ] **Tour par Tour** : Implémenter la logique des 5 manches.

### 2. Détection de Zone (Collision)
-   [ ] **Mapping Angle/Valeur** : Définir la plage d'angle correspondante à chaque valeur de diode (ex: 100V = -54° ± 10°).
-   [ ] **Vérification** : À chaque frame, vérifier si `needle.rotation` est dans la zone cible de la diode active.

### 3. Feedback & Progression
-   [ ] **Progression de Manche** : Si l'aiguille est dans la zone, augmenter une jauge/timer caché. Si la jauge est pleine, la manche est gagnée.
-   [ ] **Feedback d'Échec (Rouge)** : Si l'aiguille est HORS zone alors qu'une manche est active :
    -   Augmenter une valeur de "Danger".
    -   Appliquer un filtre rouge (`ColorMatrixFilter` ?) sur l'écran ou le background.
    -   Si "Danger" atteint 100%, Game Over.

### 4. UI & Fin de Jeu
-   [ ] **Win Condition** : Feedback visuel quand les 5 manches sont validées (ex: toutes les diodes clignotent, message succes).
-   [ ] **Callback** : Déclencher l'événement de fin pour le script parent (succès/échec).

### 5. Polish
-   [ ] **Sons** : Bruitage électrique (buzz) quand on appuie, bruit de validation quand une diode est réussie.
-   [ ] **Tweaking** : Ajuster la gravité et la vitesse de l'aiguille pour que la difficulté soit bien dosée.
