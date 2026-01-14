// Core
import { Game } from '@game-core/core/Game';
import { Assets } from 'pixi.js';
import { Entity } from '@game-core/core/Entity';

// Components
import { SpriteComponent } from '@game-core/components/SpriteComponent';
import { AutoResizeComponent } from '@game-core/components/AutoResizeComponent';
import { AutoPositionComponent } from '@game-core/components/AutoPositionComponent';
import { GaugeBehaviorComponent } from '@game-core/components/GaugeBehaviorComponent';
import { KeyControlComponent } from '@game-core/components/KeyControlComponent';

// Utils
import { Scaler } from '@game-core/utils/Scaler';

// Assets
import needle from '@coppertheft/assets/img/needle.png';


export async function createNeedle(game: Game) {
	const needleTexture = await Assets.load(needle);

	// Create Needle
	const needleEntity = new Entity("Needle");
	const needleSprite = new SpriteComponent(needleTexture);
	needleSprite.sprite.anchor.set(0.5, 0.9);


	const setSize = () => {
		needleEntity.setSize(
			Scaler.best(100),
			Scaler.best(230)
		);
	}

	const setPos = () => {
		needleEntity.setPosition(
			Scaler.x(967),
			Scaler.y(600)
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

	// Gauge Behavior
	const gaugeBehavior = new GaugeBehaviorComponent(
		-65 * (Math.PI / 180),
		65 * (Math.PI / 180),
		0.5,
		0.5
	);

	// Setup Components
	needleEntity.addComponent(needleSprite);
	needleEntity.addComponent(autoResize);
	needleEntity.addComponent(autoPosition);
	needleEntity.addComponent(gaugeBehavior);

	// Input Control
	const inputControl = new KeyControlComponent('Space', (delta) => {
		gaugeBehavior.addValue(0.03 * delta);
	});
	needleEntity.addComponent(inputControl);


	// Initial Setup
	setPos();
	setSize();

	// Add to game
	game.addEntity(needleEntity);
}