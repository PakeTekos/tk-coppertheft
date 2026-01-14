import { Game } from '@game-core/core/Game';
import { Assets } from 'pixi.js';
import { Entity } from '@game-core/core/Entity';
import { SpriteComponent } from '@game-core/components/SpriteComponent';
import { AutoResizeComponent } from '@game-core/components/AutoResizeComponent';
import { AutoPositionComponent } from '@game-core/components/AutoPositionComponent';
import { Scaler } from '@game-core/utils/Scaler';
import boxBg from '@coppertheft/assets/img/box_bg.png';

export async function createBackground(game: Game) {
	// Load specific assets for this scene
	const bgTexture = await Assets.load(boxBg);

	// Create Background
	const background = new Entity("Background");
	const bgSprite = new SpriteComponent(bgTexture);

	const setSize = () => {
		background.setSize(
			Scaler.best(1280),
			Scaler.best(1000)
		);
	}

	const setPos = () => {
		background.setPosition(
			Scaler.x(960),
			Scaler.y(540)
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