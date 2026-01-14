import { Assets } from 'pixi.js';
import { Game } from '../core/Game';
import { Scene } from '../core/Scene';
import { Entity } from '../core/Entity';
import { SpriteComponent } from '../components/SpriteComponent';
import { AutoResizeComponent } from '../components/AutoResizeComponent';
import { AutoPositionComponent } from '../components/AutoPositionComponent';
import boxBg from '@coppertheft/assets/img/box_bg.png';

export class MainScene implements Scene {
	async enter(game: Game): Promise<void> {
		await this.createBackground(game);
		// await this.createPlayer(game);
		// await this.createUI(game);
	}

	private async createBackground(game: Game) {
		// Load specific assets for this scene
		const bgTexture = await Assets.load(boxBg);

		// Create Background
		const background = new Entity("Background");
		const bgSprite = new SpriteComponent(bgTexture);

		// Auto-Resize logic
		const autoResize = new AutoResizeComponent((entity: Entity, width: number, height: number) => {
			entity.container.width = width / 2;
			entity.container.height = height / 2;
		});

		// Auto-Position logic
		const autoPosition = new AutoPositionComponent((entity: Entity, width: number, height: number) => {
			entity.container.x = width / 2;
			entity.container.y = height / 2;
		});

		// Setup Components
		background.addComponent(bgSprite);
		background.addComponent(autoResize);
		background.addComponent(autoPosition);

		// Initial Setup
		background.setPosition(
			game.app.screen.width / 2,
			game.app.screen.height / 2
		);

		background.setSize(
			game.app.screen.width / 2,
			game.app.screen.height / 2
		);

		// Add to game
		game.addEntity(background);
	}

	exit(game: Game): void {
		game.removeAllEntities();
	}
}
