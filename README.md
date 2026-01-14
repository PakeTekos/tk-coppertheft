# ⚡ Concept 2.0 : "Shock & Awe" (Choc et Stupéfaction)

> C'est une très bonne idée. Le fait de diviser l'action en deux étapes (Sécurisation -> Récolte) transforme un simple clic en une véritable mini-aventure. Ça crée du rythme : d'abord la tension/concentration, ensuite la récompense/satisfaction.

Voici une itération pour rendre ce concept encore plus "juteux" (satisfaisant) et immersif, en peaufinant les mécaniques et le visuel NUI.

L'interface NUI est divisée en **deux panneaux** qui coulissent ou changent.

---

## 🔌 Étape 1 : Le Voltmètre Analogique (La Sécurisation)

**Objectif :** Couper le jus sans faire sauter le quartier (ni vos doigts).

* **Visuel :** Un cadran à aiguille très vieux, verre fissuré. Une zone verte (*Safe Zone*) qui se déplace lentement de gauche à droite.
* **Mécanique :**
    * L'aiguille a de l'inertie.
    * Tu maintiens `Espace` (ou `Clic gauche`) pour faire monter l'aiguille (voltage), tu relâches pour qu'elle descende.
* **Le Twist :** Le courant est instable. Parfois l'aiguille fait des bonds brusques (glitchs).
* **Condition de victoire :** Il faut rester **3 secondes cumulées** dans la zone verte.
* **Feedback :** Si tu es hors zone trop longtemps, le boîtier commence à fumer et l'écran devient rouge sur les bords.
* **Résultat :** Une fois réussi, on entend un gros *"CLACK"* (disjoncteur qui saute), une lumière rouge s'éteint et une verte s'allume. On passe à l'étape 2.

---

## ✂️ Étape 2 : Le "Stripping" (La Récolte)

**Objectif :** Récupérer le cuivre. Ici, on améliore ton idée "Among Us" pour qu'elle soit moins répétitive.

* **Visuel :** 5 gros câbles verticaux apparaissent. Ils sont gainés de plastique noir épais.
* **Mécanique "Gratter pour gagner" :**
    * Au lieu de juste cliquer pour couper (trop simple), le joueur doit **Maintenir le clic et glisser vers le bas** sur chaque câble pour arracher la gaine de protection (le "stripping").
    * C'est physiquement satisfaisant : on voit la gaine se déchirer et révéler le métal en dessous.
* **Le RNG (Loot) :** Une fois dénudé, le câble révèle soit :
    1.  🥇 **Du Cuivre brillant (Jackpot) :** +1 item `raw_copper`.
    2.  🥈 **De l'Aluminium terne (Bof) :** +1 item `scrap_metal` (vaut moins cher).
    3.  ❌ **Rien (Câble vide/fibre) :** Pas de loot, juste de la frustration.
* **Le "Piège" (Risk/Reward) :**
    * Même si le courant est coupé (Étape 1 réussie), il reste parfois du courant résiduel dans un câble aléatoire (condensateur).
    * Si un câble vibre légèrement ou émet un petit *"bzzzt"* sonore, il ne faut surtout pas le toucher tout de suite. Il faut attendre 2 secondes qu'il se décharge, sinon : **Dégâts + Alerte Police immédiate.**

---

## 🏆 Pourquoi cette version est meilleure ?

1.  **Le geste "Stripping" :** Le mouvement de la souris vers le bas (*drag down*) imite le geste réel d'arracher une gaine avec une pince. C'est beaucoup plus immersif qu'un simple clic.
2.  **L'incertitude du butin :** Le joueur voit la gaine noire, il ne sait pas ce qu'il y a dessous. C'est l'effet "Ticket à gratter". Il a envie de faire les 5 câbles pour voir s'il a gagné le gros lot.
3.  **La gestion de l'échec :**
    * Raté l'étape 1 ? Tu prends une décharge et tu es éjecté du menu.
    * Raté l'étape 2 (touché le câble résiduel) ? La police arrive plus vite.

---

## 🎨 Idée de Design UI (NUI)

Pour que tu visualises bien, voici comment structurer ton HTML/CSS :

**Conteneur Principal (Le Boîtier)**
* Un cadre gris foncé métallique centré sur l'écran.

**Panel 1 (Voltmètre)**
* Une image de fond de cadran `background-image: url('meter_bg.png')`.
* Une div pour l'aiguille avec `transform: rotate(Xdeg)`.
* Une div semi-transparente verte pour la zone cible.

**Panel 2 (Câbles) - Masqué au début**
* Un conteneur Flexbox avec 5 colonnes.
* Chaque câble est une div avec deux couches :
    * **Couche du dessous :** Le métal (image cuivre ou alu).
    * **Couche du dessus :** La gaine (image caoutchouc noir).
* *Interaction :* Quand le joueur "drag" la souris, tu changes la `height` de la couche du dessus (la gaine) pour la faire descendre et révéler le dessous.

---

## 💡 Un petit "Plus" pour la Progression

Tu peux ajouter une notion de **Qualité d'outil** :

* 🛠️ **Pince Rouillée (Basique) :** La zone verte du voltmètre est toute petite (Difficile).
* ⚡ **Pince d'Électricien Pro (Cher) :** La zone verte est plus large (Facile) et il dénude les câbles plus vite.

> Ça donne une raison aux joueurs de dépenser leur argent gagné pour s'améliorer.