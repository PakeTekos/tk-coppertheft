import { Game } from '@game-core/core/Game';
import { Scene } from '@game-core/core/Scene';

import { createBackground } from './Entities/Background';
import { createVoltMeter } from './Entities/VoltMeter';
import { createNeedle } from './Entities/Needle';

export class MainScene implements Scene {
	async enter(game: Game): Promise<void> {
		await createBackground(game);
		await createVoltMeter(game);
		await createNeedle(game);
	}

	exit(game: Game): void {
		game.removeAllEntities();
	}
}
