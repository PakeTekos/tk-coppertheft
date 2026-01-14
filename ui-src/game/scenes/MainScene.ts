import { Assets } from 'pixi.js';
import { Game } from '@game-core/core/Game';
import { Scene } from '@game-core/core/Scene';
import { Entity } from '@game-core/core/Entity';
import { SpriteComponent } from '@game-core/components/SpriteComponent';
import { AutoResizeComponent } from '@game-core/components/AutoResizeComponent';
import { AutoPositionComponent } from '@game-core/components/AutoPositionComponent';
import boxBg from '@coppertheft/assets/img/box_bg.png';

export class MainScene implements Scene {
	async enter(game: Game): Promise<void> {
		await this.createBackground(game);
	}

	private async createBackground(game: Game) {
		// Load specific assets for this scene
		const bgTexture = await Assets.load(boxBg);

		// Create Background
		const background = new Entity("Background");
		const bgSprite = new SpriteComponent(bgTexture);

		const setSize = () => {
			background.setSize(
				game.app.screen.width / 1.5,
				game.app.screen.height / 1.5
			);
		}

		const setPos = () => {
			background.setPosition(
				game.app.screen.width / 2,
				game.app.screen.height / 2
			);
		}

		// Auto-Resize logic
		const autoResize = new AutoResizeComponent((entity: Entity, width: number, height: number) => {
			setSize();
		});

		// Auto-Position logic
		const autoPosition = new AutoPositionComponent((entity: Entity, width: number, height: number) => {
			setPos();
		});

		// Setup Components
		background.addComponent(bgSprite);
		background.addComponent(autoResize);
		background.addComponent(autoPosition);

		// Initial Setup
		setPos();
		setSize();

		// Add to game
		game.addEntity(background);
	}

	exit(game: Game): void {
		game.removeAllEntities();
	}
}
