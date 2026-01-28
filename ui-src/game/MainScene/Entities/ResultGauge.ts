import { Game } from '@engine/core/Game';
import { Entity } from '@engine/core/Entity';
import { GaugeFillComponent } from '@engine/components/GaugeFillComponent';

export async function createResultGauge(game: Game, name: string, color: number, position: { x: number, y: number }): Promise<Entity> {
	const gaugeEntity = new Entity(name);
	const width = 40;
	const height = 200;

	const fillComponent = new GaugeFillComponent(width, height, color);

	gaugeEntity.addComponent(fillComponent);

	gaugeEntity.setPosition(position.x, position.y);

	return gaugeEntity;
}
