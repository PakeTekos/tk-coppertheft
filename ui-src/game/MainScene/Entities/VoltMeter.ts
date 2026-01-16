import { Game } from '@game-core/core/Game';
import { Assets } from 'pixi.js';
import { Entity } from '@game-core/core/Entity';
import { SpriteComponent } from '@game-core/components/SpriteComponent';
import voltMeter from '@coppertheft/assets/img/voltmeter_bg.png';

export async function createVoltMeter(game: Game): Promise<Entity> {
	const meterTexture = await Assets.load(voltMeter);

	// Create Volt Meter
	const meter = new Entity("Volt Meter");
	const meterSprite = new SpriteComponent(meterTexture);

	// Setup Components
	meter.addComponent(meterSprite);

	const ratio = meterTexture.width / meterTexture.height;
	const desiredWidth = 500;
	meter.setSize(desiredWidth, desiredWidth / ratio);
	meter.setPosition(960, 540);

	// Initial Setup
	// setPos(); - removed
	// setSize(); - removed

	// Return entity for composition
	return meter;
}