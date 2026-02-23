# Intégration NUI - Mini-jeu tk-coppertheft

Ce document liste l'ensemble des interactions (entrantes et sortantes) entre le script Lua côté client (FiveM) et l'interface web (Vue.js / PixiJS) du mini-jeu Copper Theft.

## 📥 Appels Entrants (Lua -> NUI)
Le NUI écoute les événements envoyés via `SendNUIMessage` depuis le client Lua.

### Démarrer le jeu
- **Action** : `open`
- **Données attendues** : *Aucune pour le moment*
- **Effet** : Rend le NUI visible et déclenche l'initialisation et le démarrage d'une nouvelle partie (5 rounds).
- **Exemple Lua** :
  ```lua
  SendNUIMessage({
      action = "open"
  })
  SetNuiFocus(true, true) -- Optionnel selon comment tu gères la souris/clavier
  ```

### Forcer la fermeture du jeu
- **Action** : `close`
- **Données attendues** : *Aucune*
- **Effet** : Force la fermeture du NUI (le rend invisible) et détruit l'instance courante du jeu (arrêt des sons, nettoyage de la scène).
- **Exemple Lua** :
  ```lua
  SendNUIMessage({
      action = "close"
  })
  SetNuiFocus(false, false)
  ```

---

## 📤 Appels Sortants (NUI -> Lua)
Le NUI communique avec le client Lua via des requêtes HTTP `POST` utilisant l'API natif de FiveM (callbacks NUI).

### Fin de partie (Victoire ou Défaite)
- **Endpoint (Event)** : `close` -> Url complète : `https://tk-coppertheft/close` (si le nom de la resource est `tk-coppertheft`).
- **Payload (JSON)** : `{ "success": boolean }`
- **Effet** : Envoyé automatiquement lorsque le joueur termine les 5 rounds (victoire) ou échoue (game over). Cet appel intervient toujours avec un léger délai pour laisser tourner l'animation et le son de fin (3.5s pour la victoire, 2.5s pour l'échec).
- **Exemple de callback Lua attendu** :
  ```lua
  RegisterNUICallback('close', function(data, cb)
      SetNuiFocus(false, false)
      
      if data.success then
          print("Le joueur a gagné !")
          -- Logique de récompense / ouverture de porte
      else
          print("Le joueur a perdu (électrocution/Game Over).")
          -- Logique d'échec / dégâts
      end

      cb('ok')
  end)
  ```
