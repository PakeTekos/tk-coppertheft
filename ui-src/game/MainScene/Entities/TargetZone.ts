import { Game } from '@game-core/core/Game';
import { Graphics } from 'pixi.js';
import { Entity } from '@game-core/core/Entity';
import { Scaler } from '@game-core/utils/Scaler';
import { ZoneComponent } from '@game-core/components/ZoneComponent';

export async function createTargetZone(game: Game): Promise<Entity> {
	const zoneEntity = new Entity("TargetZone");
	const graphics = new Graphics();

	// Draw the zone
	const needleMin = -75 * (Math.PI / 180);
	const needleMax = 75 * (Math.PI / 180);
	const zoneWidth = 20 * (Math.PI / 180); // 30 degrees width

	// Randomize position
	const maxStart = needleMax - zoneWidth;
	const minStart = needleMin;
	const startAngle = Math.random() * (maxStart - minStart) + minStart;
	const endAngle = startAngle + zoneWidth;

	const cx = -7;
	const cy = -100;

	const bgRadius = Scaler.best(460);

	const solveRadius = (angle: number): number => {
		const cost = Math.cos(angle);
		const sint = Math.sin(angle);
		const B = -2 * (cx * cost + cy * sint);
		const K = (cx * cx + cy * cy) - bgRadius * bgRadius;

		const halfB = B / 2;
		const disc = halfB * halfB - K;
		if (disc < 0) return 0;
		return -halfB + Math.sqrt(disc);
	};

	const draw = () => {
		graphics.clear();
		graphics.moveTo(0, 0);

		// Loop from start to end angle
		const step = 2 * (Math.PI / 180);
		const pixiStart = startAngle + (Math.PI * 1.5);
		const pixiEnd = endAngle + (Math.PI * 1.5);

		for (let a = pixiStart; a <= pixiEnd; a += step) {
			const r = solveRadius(a);
			graphics.lineTo(r * Math.cos(a), r * Math.sin(a));
		}
		// Final point
		const rEnd = solveRadius(pixiEnd);
		graphics.lineTo(rEnd * Math.cos(pixiEnd), rEnd * Math.sin(pixiEnd));

		graphics.lineTo(0, 0);
		graphics.fill({ color: 0x00FF00, alpha: 0.4 });
	};

	zoneEntity.container.addChild(graphics);

	// Local Transforms
	zoneEntity.setPosition(7, 100);
	draw();

	// Add Zone Component
	const zoneComponent = new ZoneComponent(startAngle, endAngle);
	zoneEntity.addComponent(zoneComponent);

	// Return
	return zoneEntity;
}
