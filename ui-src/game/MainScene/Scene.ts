import { Scene } from "@engine/core/Scene"
import { Game } from "@engine/core/Game"
import { RenderSystem } from "@engine/systems/RenderSystem"
import { PhysicsSystem } from "@engine/systems/PhysicsSystem"
import { SpringSystem } from "@engine/systems/SpringSystem"
import { InputSystem } from "@engine/systems/InputSystem"
import { TextSystem } from "@engine/systems/TextSystem"
import { VoltmeterSystem } from "./Systems/VoltmeterSystem"

import { createBackground } from "./Entities/Background"
import { createVoltmeter } from "./Entities/Voltmeter"
import { createDiodes } from "./Entities/Diodes"

export class MainScene implements Scene {
	async enter(game: Game): Promise<void> {
		game.world.addSystem(new RenderSystem(game.app.stage));
		game.world.addSystem(new PhysicsSystem());
		game.world.addSystem(new SpringSystem());
		game.world.addSystem(new InputSystem(game.app.canvas as HTMLCanvasElement));
		game.world.addSystem(new TextSystem());
		game.world.addSystem(new VoltmeterSystem());

		await createBackground(game);
		await createVoltmeter(game);
		await createDiodes(game);
	}

	exit(game: Game): void {
		game.removeAllEntities();
	}
}
