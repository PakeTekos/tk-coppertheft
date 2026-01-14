import { Game } from '@game-core/core/Game';
import { Entity } from '@game-core/core/Entity';
import { Graphics } from 'pixi.js';
import { GaugeFillComponent } from '@game-core/components/GaugeFillComponent';
import { Scaler } from '@game-core/utils/Scaler';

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
