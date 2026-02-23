import { Sprite, Assets, Graphics } from "pixi.js";
import { Entity } from "@engine/core/Entity";
import { Game } from "@engine/core/Game";
import { TransformComponent } from "@engine/components/TransformComponent";
import { GraphicsComponent } from "@engine/components/GraphicsComponent";

import voltmeter_bg from "../../../assets/img/voltmeter_bg.png";
import needle_img from "../../../assets/img/needle.png";

import { PhysicsComponent } from "@engine/components/PhysicsComponent";
import { VoltmeterComponent } from "../Components/VoltmeterComponent";
import { ShakeComponent } from "@engine/components/ShakeComponent";

/**
 * Creates the Voltmeter UI (Background + Needle) centered on screen.
 */
export async function createVoltmeter(game: Game) {
    // Load assets
    const bgTexture = await Assets.load(voltmeter_bg);
    const needleTexture = await Assets.load(needle_img);

    const centerX = 1920 / 2;
    const centerY = 1080 / 2;

    // 1. Voltmeter Background
    const bgSprite = Sprite.from(bgTexture);
    bgSprite.anchor.set(0.5);

    const bgEntity = new Entity("VoltmeterBackground");
    // Scale set to 0.5
    bgEntity.addComponent(new TransformComponent(centerX, centerY, 0, 0.5, 0.5));
    bgEntity.addComponent(new GraphicsComponent(bgSprite));
    bgEntity.addComponent(new ShakeComponent(0, "voltmeter"));

    game.addEntity(bgEntity);

    // 2. Voltmeter Needle
    const needleSprite = Sprite.from(needleTexture);
    needleSprite.anchor.set(0.5, 0.88); // Initial anchor at center

    const needleEntity = new Entity("VoltmeterNeedle");
    // Placed at the same coordinates as the background
    // User set custom Y and Scale
    needleEntity.addComponent(new TransformComponent(centerX, centerY + 45, 0, 0.5, 0.65));
    needleEntity.addComponent(new GraphicsComponent(needleSprite));
    needleEntity.addComponent(new VoltmeterComponent());

    // Physics for animation
    needleEntity.addComponent(new PhysicsComponent(0, 0, 0, 0.1));
    needleEntity.addComponent(new ShakeComponent(0, "voltmeter"));

    game.addEntity(needleEntity);
}
