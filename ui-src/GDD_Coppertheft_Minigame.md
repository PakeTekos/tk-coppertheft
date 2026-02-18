# Game Design Document: Copper Theft Mini-Game (Voltmeter)

## Concept
Le joueur doit ajuster la tension d'un circuit électrique en alignant une aiguille de voltmètre sur la valeur cible indiquée par une diode allumée. C'est un jeu d'adresse et de maintien de position.

## Éléments Visuels
- **Aiguille** : Indicateur mobile sur le voltmètre.
- **Voltmètre** : Cadran affichant les zones de tension.
- **Diodes** : Indicateurs lumineux représentant les valeurs cibles (ex: 0, 100, 200, etc.).
- **Labels** : Numéros affichés sous forme de texte correspondant aux diodes.

## Mécaniques de Jeu

### Contrôles
- **Espace** : Faire monter l'aiguille.
- **Relâchement** : L'aiguille redescend (gravité simulée).

### Déroulement (Game Loop)
Le jeu se déroule en 5 manches (une pour chaque diode).

1.  **Activation** : Une diode s'allume aléatoirement parmi celles disponibles. Elle indique la tension cible (ex: 100V).
2.  **Objectif** : Le joueur doit maintenir l'aiguille dans la zone du voltmètre correspondant à la diode allumée.
3.  **Progression (Manche)** :
    - Le joueur doit garder l'aiguille dans la zone cible pendant un temps défini (*à définir*).
    - Une fois le temps validé, la diode s'éteint et une nouvelle manche commence avec une autre diode.
4.  **Victoire** : Le joueur gagne le mini-jeu après avoir réussi les 5 manches.

### Feedback & Échec
- **Zone Incorrecte** : Si l'aiguille n'est pas dans la zone attendue alors qu'une diode est active :
    - Le joueur est en train de perdre.
    - **Feedback Visuel** : L'écran devient progressivement rouge pour indiquer l'urgence/l'erreur.
- **Zone Correcte** : Si l'aiguille est dans la zone :
    - Le joueur accumule de la progression pour valider la manche.
    - Le feedback rouge diminue ou disparaît.

## Paramètres (Ajustables)
- **Vitesse de montée/descente de l'aiguille**.
- **Taille des zones de tolérance** sur le voltmètre.
- **Temps requis** pour valider une diode.
- **Vitesse du feedback rouge** (punition).
