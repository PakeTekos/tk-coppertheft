import { Game } from '@game-core/core/Game';
import { Assets } from 'pixi.js';
import { Entity } from '@game-core/core/Entity';
import { SpriteComponent } from '@game-core/components/SpriteComponent';
import { AutoResizeComponent } from '@game-core/components/AutoResizeComponent';
import { AutoPositionComponent } from '@game-core/components/AutoPositionComponent';
import { Scaler } from '@game-core/utils/Scaler';
import voltMeter from '@coppertheft/assets/img/voltmeter_bg.png';

export async function createVoltMeter(game: Game): Promise<Entity> {
	const meterTexture = await Assets.load(voltMeter);

	// Create Volt Meter
	const meter = new Entity("Volt Meter");
	const meterSprite = new SpriteComponent(meterTexture);

	const setSize = () => {
		meter.setSize(
			Scaler.best(640),
			Scaler.best(600)
		);
	}

	const setPos = () => {
		meter.setPosition(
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
	meter.addComponent(meterSprite);
	meter.addComponent(autoResize);
	meter.addComponent(autoPosition);

	// Initial Setup
	setPos();
	setSize();

	// Return entity for composition
	return meter;
}