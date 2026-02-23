import { Scene } from "@engine/core/Scene"
import { Game } from "@engine/core/Game"
import { RenderSystem } from "@engine/systems/RenderSystem"
import { PhysicsSystem } from "@engine/systems/PhysicsSystem"
import { SpringSystem } from "@engine/systems/SpringSystem"
import { InputSystem } from "@engine/systems/InputSystem"
import { TextSystem } from "@engine/systems/TextSystem"
import { VoltmeterSystem } from "./Systems/VoltmeterSystem"
import { GameLogicSystem } from "./Systems/GameLogicSystem"
import { FeedbackSystem } from "./Systems/FeedbackSystem"
import { AudioSystem } from "@engine/systems/AudioSystem"
import { ShakeSystem } from "@engine/systems/ShakeSystem"

import { createBackground } from "./Entities/Background"
import { createVoltmeter } from "./Entities/Voltmeter"
import { createDiodes } from "./Entities/Diodes"
import { post } from "../../utils/fivem"

export class MainScene implements Scene {
	private startTimeout: any = null;

	async enter(game: Game): Promise<void> {
		game.world.addSystem(new RenderSystem(game.app.stage));
		game.world.addSystem(new PhysicsSystem());
		game.world.addSystem(new SpringSystem());
		game.world.addSystem(new InputSystem(game.app.canvas as HTMLCanvasElement));
		game.world.addSystem(new TextSystem());
		game.world.addSystem(new VoltmeterSystem());
		game.world.addSystem(new GameLogicSystem());
		game.world.addSystem(new FeedbackSystem(game.app.canvas as HTMLCanvasElement, game.app.stage));
		game.world.addSystem(new AudioSystem());
		game.world.addSystem(new ShakeSystem());

		await createBackground(game);
		await createVoltmeter(game);
		await createDiodes(game);

		// Start the game logic after a short delay to ensure entities are indexed
		const gameLogic = game.world.getSystem(GameLogicSystem);
		if (gameLogic) {
			gameLogic.onFinish = (success: boolean) => {
				post('close', { success });
			};

			this.startTimeout = setTimeout(() => {
				gameLogic.startGame();
			}, 100);
		}
	}

	exit(game: Game): void {
		if (this.startTimeout) {
			clearTimeout(this.startTimeout);
			this.startTimeout = null;
		}
		game.removeAllEntities();
	}
}
