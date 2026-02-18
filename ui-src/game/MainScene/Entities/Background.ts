import { Sprite, Assets } from "pixi.js";
import { Entity } from "@engine/core/Entity";
import { Game } from "@engine/core/Game";
import { TransformComponent } from "@engine/components/TransformComponent";
import { GraphicsComponent } from "@engine/components/GraphicsComponent";
import { TextComponent } from "@engine/components/TextComponent";
import box_bg from "../../../assets/img/box_bg.png"

export async function createBackground(game: Game) {
	// Load specific assets for this scene
	const texture = await Assets.load(box_bg);

	const centerX = 1920 / 2;
	const centerY = 1080 / 2;

	const sprite = Sprite.from(texture);
	sprite.anchor.set(0.5)
	// Create Background
	const backgroundEntity = new Entity("Background");
	backgroundEntity.addComponent(new TransformComponent(centerX, centerY));
	backgroundEntity.addComponent(new GraphicsComponent(sprite));
	game.addEntity(backgroundEntity);

	// 3. Voltmeter Labels (Scale)
	const values = ["500", "400", "300", "200", "100", "0"];
	const startY = centerY - 200; // Start high
	const gap = 100;

	values.forEach((val, index) => {
		const labelEntity = new Entity(`VoltmeterLabel_${val}`);
		// Stack them vertically
		labelEntity.addComponent(new TransformComponent(600, startY + (index * gap)));
		labelEntity.addComponent(new GraphicsComponent(null as any));
		labelEntity.addComponent(new TextComponent(val, {
			fontFamily: "Lacquer",
			fontSize: 60,
			fontWeight: 'bold',
			fill: '#4d4c4cff',

			dropShadow: {
				color: '#ffffff',
				alpha: 0.3,
				blur: 2,
				angle: -Math.PI / 4,
				distance: 2,
			},

			stroke: {
				color: '#111111',
				width: 1,
			}
		}, 1.0));
		game.addEntity(labelEntity);
	});

	game.addEntity(backgroundEntity);
}
