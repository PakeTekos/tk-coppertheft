import { Scene } from "@engine/core/Scene"
import { Game } from "@engine/core/Game"
import { RenderSystem } from "@engine/systems/RenderSystem"

import { createBackground } from "./Entities/Background"

export class MainScene implements Scene {
	async enter(game: Game): Promise<void> {
		game.world.addSystem(new RenderSystem(game.app.stage));

		createBackground(game);
	}

	exit(game: Game): void {
		game.removeAllEntities();
	}
}



// import { Game } from '@engine/core/Game';
// import { Scene } from '@engine/core/Scene';

// import { createBackground } from './Entities/Background';
// import { createVoltMeter } from './Entities/VoltMeter';
// import { createTargetZone } from './Entities/TargetZone';
// import { createNeedle } from './Entities/Needle';
// import { createResultGauge } from './Entities/ResultGauge';
// import { GaugeFeedbackComponent } from '@engine/components/GaugeFeedbackComponent';
// import { Entity } from '@engine/core/Entity';

// // Systems
// import { GaugeRenderSystem } from '@engine/systems/GaugeRenderSystem';
// import { GaugeBehaviorSystem } from '@engine/systems/GaugeBehaviorSystem';
// import { GaugeFeedbackSystem } from '@engine/systems/GaugeFeedbackSystem';
// import { SpriteSystem } from '@engine/systems/SpriteSystem';
// import { ControlSystem } from '@engine/systems/ControlSystem';
// import { TextSystem } from '@engine/systems/TextSystem';


// export class MainScene implements Scene {
// 	async enter(game: Game): Promise<void> {
// 		// Register Systems
// 		// Order matters: Input -> Logic -> Render
// 		game.addSystem(new ControlSystem(20));
// 		game.addSystem(new GaugeBehaviorSystem(10));
// 		game.addSystem(new GaugeFeedbackSystem(10));

// 		// Render Systems
// 		game.addSystem(new GaugeRenderSystem(-10));
// 		game.addSystem(new SpriteSystem(-10));
// 		game.addSystem(new TextSystem(-10));

// 		await createBackground(game);
// 		const voltMeter = await createVoltMeter(game);
// 		const targetZone = await createTargetZone(game);
// 		const needle = await createNeedle(game);
// 		const leftGauge = await createResultGauge(game, "LeftGauge", 0xFF0000,
// 			{ x: 550, y: 450 }); // Red
// 		const rightGauge = await createResultGauge(game, "RightGauge", 0x00FF00,
// 			{ x: 1350, y: 450 }); // Green

// 		// Parenting
// 		// voltMeter.container.addChild(targetZone.container);
// 		voltMeter.container.addChild(needle.container);

// 		// Add to Game System
// 		game.addEntity(voltMeter); // Parent added to stage
// 		// game.addEntity(leftGauge);
// 		// game.addEntity(rightGauge);

// 		// game.registerEntity(targetZone); // Child logic update
// 		game.registerEntity(needle); // Child logic update

// 		// Logic Entity
// 		const logicEntity = new Entity("GameLogic");
// 		const feedback = new GaugeFeedbackComponent(
// 			needle,
// 			targetZone,
// 			rightGauge, // Success (Green)
// 			leftGauge   // Fail (Red)
// 		);
// 		logicEntity.addComponent(feedback);
// 		game.addEntity(logicEntity);
// 	}

// 	exit(game: Game): void {
// 		game.removeAllEntities();
// 	}
// }
