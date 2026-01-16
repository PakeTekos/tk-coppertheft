import { Game } from '@game-core/core/Game';
import { Assets } from 'pixi.js';
import { Entity } from '@game-core/core/Entity';
import { SpriteComponent } from '@game-core/components/SpriteComponent';
import boxBg from '@coppertheft/assets/img/box_bg.png';

export async function createBackground(game: Game) {
	// Load specific assets for this scene
	const bgTexture = await Assets.load(boxBg);

	// Create Background
	const background = new Entity("Background");
	const bgSprite = new SpriteComponent(bgTexture);

	background.setPosition(960, 540);
	background.setSize(1280, 1000);

	// Setup Components
	background.addComponent(bgSprite);

	// Initial Setup
	// setPos(); - removed
	// setSize(); - removed

	// Add to game
	game.addEntity(background);
}