import { Game } from '@game-core/core/Game';
import { Scene } from '@game-core/core/Scene';

import { createBackground } from './Entities/Background';
import { createVoltMeter } from './Entities/VoltMeter';
import { createTargetZone } from './Entities/TargetZone';
import { createNeedle } from './Entities/Needle';


export class MainScene implements Scene {
	async enter(game: Game): Promise<void> {
		await createBackground(game);
		const voltMeter = await createVoltMeter(game);
		const targetZone = await createTargetZone(game);
		const needle = await createNeedle(game);

		// Parenting
		voltMeter.container.addChild(targetZone.container);
		voltMeter.container.addChild(needle.container);

		// Add to Game System
		game.addEntity(voltMeter); // Parent added to stage
		game.registerEntity(targetZone); // Child logic update
		game.registerEntity(needle); // Child logic update
	}

	exit(game: Game): void {
		game.removeAllEntities();
	}
}
