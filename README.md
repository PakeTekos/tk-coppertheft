# tk-coppertheft

A FiveM mini-game resource for a **copper theft** activity. Players interact with electrical junction boxes scattered across the map to steal copper, triggering an interactive voltmeter mini-game built on top of [`tk-engine`](https://github.com/PakeTekos/tk-engine).

> **Context:** This resource was built as part of the [PakeTekos](https://github.com/PakeTekos) FiveM server project. It serves as the primary showcase for `tk-engine`, demonstrating how the ECS framework can power a complete, production-ready in-game mini-game.

---

## Gameplay

1. Player targets an electrical junction box in the world (using `qb-target`).
2. If conditions are met (correct item, cooldown expired), a theft animation plays.
3. The NUI mini-game opens: a **voltmeter** interface.
4. The player must hold `Space` to raise a needle and maintain it within the target zone indicated by the active diode — for 5 rounds.
5. On success: copper items are awarded. On failure: a police dispatch may be triggered.

---

## Mini-game Design

The voltmeter mini-game was designed with a formal [Game Design Document](./ui-src/GDD_Coppertheft_Minigame.md) before implementation.

**Mechanics:**
- The needle is subject to gravity (falls when `Space` is released), spring physics (returns to rest), and player input (rises on `Space` hold).
- A target zone lights up (diode). The player must keep the needle inside it for a set duration.
- If the needle leaves the zone, the screen progressively turns red as a failure warning.
- 5 rounds must be completed to win.

**All parameters are configurable** in `config.lua`: cooldown, copper drop rates, target props, animation dict, police alert chance.

---

## Architecture

```
tk-coppertheft/
├── config.lua              — Configurable parameters
├── fxmanifest.lua
├── client/
│   └── main.lua            — Target registration, NUI bridge, anti-cheat (client side)
├── server/
│   └── main.lua            — Item validation, distance check, model check, rewards
└── ui-src/                 — TypeScript mini-game source (built by tk-ui)
    ├── GDD_Coppertheft_Minigame.md
    ├── game/
    │   └── MainScene/
    │       ├── Scene.ts             — Scene bootstrap: system + entity registration
    │       ├── VoltmeterConfig.ts   — Zone definitions and game constants
    │       ├── Systems/
    │       │   ├── VoltmeterSystem.ts   — Needle physics & zone detection
    │       │   ├── GameLogicSystem.ts   — Round management & win/loss logic
    │       │   └── FeedbackSystem.ts    — Red overlay feedback effect
    │       └── Entities/
    │           ├── Voltmeter.ts    — Voltmeter sprite & zones
    │           ├── Diodes.ts       — Target indicator lights
    │           └── Background.ts   — Scene background
    └── utils/
        └── fivem.ts        — NUI communication helpers
```

### Scene bootstrap

The `MainScene` wires `tk-engine` systems together:

```ts
// MainScene/Scene.ts
game.world.addSystem(new RenderSystem(game.app.stage));
game.world.addSystem(new PhysicsSystem());     // needle gravity
game.world.addSystem(new SpringSystem());      // needle return-to-rest
game.world.addSystem(new InputSystem(...));    // Space key
game.world.addSystem(new VoltmeterSystem());   // zone detection
game.world.addSystem(new GameLogicSystem());   // win/loss
game.world.addSystem(new FeedbackSystem(...)); // red overlay
game.world.addSystem(new ShakeSystem());       // visual shake on error
```

---

## Security

All reward logic is validated **server-side**. The client only sends coordinates and a model hash — the server independently verifies:

1. **Item check** — player must hold a `wire_cutter` in inventory
2. **Distance check** — server-side distance ≤ 10.0 units (cannot be spoofed client-side)
3. **Model validation** — only props listed in `Config.CopperProps` are accepted
4. **Cooldown** — server-side cooldown, independent of the client's

```lua
-- server/main.lua
if not Player.Functions.HasItem(Config.HarvestItem) then return end
if distance > 10.0 then return end
if not validModel then return end
if not canSteal(Player) then return end
```

---

## Configuration

```lua
-- config.lua
Config = {
    CopperProps = { 'prop_elecbox_01a', ... },  -- Targetable world props
    CopperAnimation = { dict = '...', clip = '...' },
    Cooldown = 10000,                             -- ms between steals
    CopperDropRate = { item = "copper", min = 1, max = 3 },
    AlertChance = 5,                              -- % chance to alert police
    HarvestItem = "wire_cutter"                   -- Required item
}
```

---

## Dependencies

### FiveM Resources

| Resource | Required | Role |
|---|:---:|---|
| [qb-core](https://github.com/qbcore-framework/qb-core) | ✅ | Player data, callbacks, notifications |
| [qb-target](https://github.com/qbcore-framework/qb-target) | ✅ | World prop interaction zones |
| [oxmysql](https://github.com/overextended/oxmysql) | — | Not used directly (inherited from server) |

### UI Build

The `ui-src/` code is **not self-building**. It requires [`tk-ui`](https://github.com/PakeTekos/tk-ui) to compile and output a static SPA into the `ui/` folder.

```
tk-ui/  →  npm run build  →  tk-coppertheft/ui/index.html
```

The `ui/` directory is **gitignored** and **must be generated** before the resource can run. See the [tk-ui README](https://github.com/PakeTekos/tk-ui) for setup instructions.

### Engine

This resource depends on [`tk-engine`](https://github.com/PakeTekos/tk-engine) at build time (TypeScript source, resolved via `@engine` alias in tk-ui). There is no runtime dependency on `tk-engine` — it is bundled into the final JS output.

---

## Installation

1. Clone this repository into your `resources/[your-category]/` folder.
2. Set up and run [`tk-ui`](https://github.com/PakeTekos/tk-ui) to generate the `ui/` directory.
3. Add `ensure tk-coppertheft` to your `server.cfg`.
4. Add the required items (`wire_cutter`, `copper`) to your QBCore shared items.
5. Adjust `config.lua` to your server's needs.
