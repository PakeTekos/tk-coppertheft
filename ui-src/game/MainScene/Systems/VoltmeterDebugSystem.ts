import { System } from "@engine/core/System";
import { Graphics } from "pixi.js";
import { VOLTAGE_ANGLES, VOLTAGE_COLORS, TOLERANCE, CENTER_X, CENTER_Y, NEEDLE_OFFSET_Y } from "../VoltmeterConfig";
import { GameLogicSystem, GameState } from "./GameLogicSystem";

export class VoltmeterDebugSystem extends System {
    private graphics: Graphics;

    constructor(stage: any) {
        super(1); // Low priority
        this.graphics = new Graphics();
        this.graphics.zIndex = 9999; // Ensure it's on top
        stage.addChild(this.graphics);
        stage.sortableChildren = true; // Enable sorting
    }

    public update(delta: number): void {
        if (!this.world) return;

        const gameLogic = this.world.getSystem(GameLogicSystem);
        if (!gameLogic) return;

        this.graphics.clear();

        const currentTarget = gameLogic.getCurrentTarget();
        const state = gameLogic.getState();

        // Target center point (where the needle pivots)
        const pivotX = CENTER_X;
        const pivotY = CENTER_Y + NEEDLE_OFFSET_Y;
        const radius = 250;

        Object.entries(VOLTAGE_ANGLES).forEach(([label, angle]) => {
            const isCurrent = currentTarget === label && state === GameState.PLAYING;
            const color = VOLTAGE_COLORS[label] || 0xFFFFFF;

            // Offset: Needle 0 is Up, Arc 0 is Right. Difference is -PI/2.
            const offset = -Math.PI / 2;
            // Draw Target Zone (Arc)
            const startAngle = angle - TOLERANCE + offset;
            const endAngle = angle + TOLERANCE + offset;

            // if (isCurrent) {
            // Active Target (Bright Color)
            this.graphics.moveTo(pivotX, pivotY);
            this.graphics.arc(pivotX, pivotY, radius, startAngle, endAngle);
            this.graphics.lineTo(pivotX, pivotY);
            this.graphics.fill({ color: color, alpha: 0.5 });
            this.graphics.stroke({ width: 3, color: color, alpha: 1 });
            // } else {
            //     // Inactive Target (Dim Color)
            //     this.graphics.moveTo(pivotX, pivotY);
            //     this.graphics.arc(pivotX, pivotY, radius, startAngle, endAngle);
            //     this.graphics.lineTo(pivotX, pivotY);
            //     this.graphics.stroke({ width: 1, color: color, alpha: 0.3 });
            // }

            // Draw center line for each target
            const centerAngle = angle + offset;
            const lineX = pivotX + Math.cos(centerAngle) * (radius + 20); // slightly longer
            const lineY = pivotY + Math.sin(centerAngle) * (radius + 20);

            this.graphics.moveTo(pivotX, pivotY);
            this.graphics.lineTo(lineX, lineY);
            this.graphics.stroke({ width: 2, color: color, alpha: isCurrent ? 1 : 0.3 });
        });
    }
}
