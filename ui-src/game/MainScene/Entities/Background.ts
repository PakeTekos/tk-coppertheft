import { Sprite, Assets, Texture } from "pixi.js";
import { Entity } from "@engine/core/Entity";
import { Game } from "@engine/core/Game";
import { TransformComponent } from "@engine/components/TransformComponent";
import { GraphicsComponent } from "@engine/components/GraphicsComponent";
import box_bg from "../../../assets/img/box_bg.png"

export async function createBackground(game: Game) {
	// Load specific assets for this scene
	const texture = await Assets.load(box_bg);

	const sprite = Sprite.from(texture);
	sprite.anchor.set(0.5)
	// Create Background
	const backgroundEntity = new Entity("Background");
	backgroundEntity.addComponent(new TransformComponent(1920 / 2, 1080 / 2));
	backgroundEntity.addComponent(new GraphicsComponent(sprite));

	game.addEntity(backgroundEntity);
}