// Core
import { Game } from '@engine/core/Game';
import { Assets } from 'pixi.js';
import { Entity } from '@engine/core/Entity';

// Components
import { SpriteComponent } from '@engine/components/SpriteComponent';
import { GaugeBehaviorComponent } from '@engine/components/GaugeBehaviorComponent';
import { KeyControlComponent } from '@engine/components/KeyControlComponent';

// Utils
import { Scaler } from '@engine/utils/Scaler';

// Assets
import needle from '@coppertheft/assets/img/needle.png';


export async function createNeedle(game: Game): Promise<Entity> {
	const needleTexture = await Assets.load(needle);

	// Create Needle
	const needleEntity = new Entity("Needle");
	const needleSprite = new SpriteComponent(needleTexture);
	needleSprite.sprite.anchor.set(0.5, 0.9);

	// Gauge Behavior
	const gaugeBehavior = new GaugeBehaviorComponent(
		-80 * (Math.PI / 180),
		80 * (Math.PI / 180),
		0.5,
		0.5
	);

	// Setup Components
	needleEntity.addComponent(needleSprite);
	// Removed AutoResize/AutoPosition
	needleEntity.addComponent(gaugeBehavior);

	// Input Control
	const inputControl = new KeyControlComponent('Space', (delta) => {
		gaugeBehavior.addValue(0.03 * delta);
	});
	needleEntity.addComponent(inputControl);

	needleEntity.setPosition(7, 100);
	const ratio = needleTexture.width / needleTexture.height;
	const desiredWidth = 100;
	needleEntity.setSize(desiredWidth, desiredWidth / ratio);

	// Return
	return needleEntity;
}