import { Game } from '@engine/core/Game';
import { Entity } from '@engine/core/Entity';
import { Graphics } from 'pixi.js';
import { GaugeFillComponent } from '@engine/components/GaugeFillComponent';
import { Scaler } from '@engine/utils/Scaler';

export async function createResultGauge(game: Game, name: string, color: number, position: { x: number, y: number }): Promise<Entity> {
	const gaugeEntity = new Entity(name);
	const graphics = new Graphics();

	const width = 40;
	const height = 200;

	const fillComponent = new GaugeFillComponent(graphics, width, height, color);

	gaugeEntity.container.addChild(graphics);
	gaugeEntity.addComponent(fillComponent);

	gaugeEntity.setPosition(Scaler.x(position.x), Scaler.y(position.y));

	return gaugeEntity;
}
