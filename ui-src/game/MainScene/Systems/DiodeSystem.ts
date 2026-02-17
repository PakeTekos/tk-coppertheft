import { System } from "@engine/core/System";
import { DiodeComponent } from "../Components/DiodeComponent";
import { GraphicsComponent } from "@engine/components/GraphicsComponent";
import { Sprite, Texture } from "pixi.js";

export class DiodeSystem extends System {
    private onTexture: Texture | null = null;
    private offTexture: Texture | null = null;

    constructor(onTexture: Texture, offTexture: Texture) {
        super();
        this.onTexture = onTexture;
        this.offTexture = offTexture;
    }

    update(delta: number): void {
        // No per-frame logic needed for static diode display
    }

    /**
     * Set the state of a specific diode
     * @param rowValue The label value (e.g. "500")
     * @param index The index of the diode (0-4)
     * @param isOn New state
     */
    public setDiode(rowValue: string, index: number, isOn: boolean) {
        if (!this.world) return;

        const entities = this.world.getEntitiesWith(DiodeComponent, GraphicsComponent);
        for (const entity of entities) {
            const diode = entity.getComponent(DiodeComponent)!;
            if (diode.value === rowValue && diode.index === index) {
                diode.isOn = isOn;
                const graphics = entity.getComponent(GraphicsComponent)!;
                const sprite = graphics.object as Sprite;
                if (sprite && (this.onTexture && this.offTexture)) {
                    sprite.texture = isOn ? this.onTexture : this.offTexture;
                }
                break;
            }
        }
    }
}
