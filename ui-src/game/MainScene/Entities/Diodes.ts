import { Sprite, Assets } from "pixi.js";
import { Entity } from "@engine/core/Entity";
import { Game } from "@engine/core/Game";
import { TransformComponent } from "@engine/components/TransformComponent";
import { GraphicsComponent } from "@engine/components/GraphicsComponent";
import diode_off_img from "../../../assets/img/diode_off.png"
import diode_on_img from "../../../assets/img/diode_on.png"
import { DiodeComponent } from "../Components/DiodeComponent";
import { DiodeSystem } from "../Systems/DiodeSystem";

export async function createDiodes(game: Game) {
    // Load assets
    const diodeOffTex = await Assets.load(diode_off_img);
    const diodeOnTex = await Assets.load(diode_on_img);

    // Register Diode System
    game.world.addSystem(new DiodeSystem(diodeOnTex, diodeOffTex));

    const values = ["500", "400", "300", "200", "100", "0"];
    const centerY = 1080 / 2;
    const startY = centerY - 210;
    const gap = 100;

    values.forEach((val, index) => {
        const diodeEntity = new Entity(`Diode_${val}_0`);

        const diodeX = 650;
        const diodeY = (startY - 25) + (index * gap);

        const diodeSprite = Sprite.from(diodeOffTex);
        diodeSprite.anchor.set(0.5);

        diodeEntity.addComponent(new TransformComponent(diodeX, diodeY, 0, 0.2, 0.2));
        diodeEntity.addComponent(new GraphicsComponent(diodeSprite));
        diodeEntity.addComponent(new DiodeComponent(val, 0, false));

        game.addEntity(diodeEntity);
    });
}
