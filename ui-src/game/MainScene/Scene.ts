import { Scene } from "@engine/core/Scene"
import { Game } from "@engine/core/Game"
import { RenderSystem } from "@engine/systems/RenderSystem"

import { createBackground } from "./Entities/Background"
import { createVoltmeter } from "./Entities/Voltmeter"

export class MainScene implements Scene {
	async enter(game: Game): Promise<void> {
		game.world.addSystem(new RenderSystem(game.app.stage));

		await createBackground(game);
		await createVoltmeter(game);
	}

	exit(game: Game): void {
		game.removeAllEntities();
	}
}
