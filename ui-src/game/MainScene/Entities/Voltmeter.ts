import { Sprite, Assets, Graphics } from "pixi.js";
import { Entity } from "@engine/core/Entity";
import { Game } from "@engine/core/Game";
import { TransformComponent } from "@engine/components/TransformComponent";
import { GraphicsComponent } from "@engine/components/GraphicsComponent";

import voltmeter_bg from "../../../assets/img/voltmeter_bg.png";
import needle_img from "../../../assets/img/needle.png";

import { PhysicsComponent } from "@engine/components/PhysicsComponent";
import { SpringComponent } from "@engine/components/SpringComponent";
import { VoltmeterComponent } from "../Components/VoltmeterComponent";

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

    game.addEntity(bgEntity);

    // 2. Voltmeter Needle
    const needleSprite = Sprite.from(needleTexture);
    needleSprite.anchor.set(0.5, 0.88); // Initial anchor at center

    // // --- DEBUG: Point rouge sur l'ancre ---
    // const debugDot = new Graphics()
    //     .circle(0, 0, 5)
    //     .fill(0xff0000);
    // needleSprite.addChild(debugDot);
    // // --------------------------------------


    const needleEntity = new Entity("VoltmeterNeedle");
    // Placed at the same coordinates as the background
    // User set custom Y and Scale
    needleEntity.addComponent(new TransformComponent(centerX, centerY + 45, 0, 0.5, 0.65));
    needleEntity.addComponent(new GraphicsComponent(needleSprite));
    needleEntity.addComponent(new VoltmeterComponent());

    // Physics and Spring for animation
    // Resting position: -90 degrees (~ -1.57 radians)
    const targetAngle = -Math.PI / 2;

    needleEntity.addComponent(new PhysicsComponent(0, 0, 0, 0.4)); // Drastically higher friction (0.4)
    needleEntity.addComponent(new SpringComponent(targetAngle, 0.002, 0.1)); // Extremely low stiffness (0.002) and high damping (0.4)

    game.addEntity(needleEntity);
}
