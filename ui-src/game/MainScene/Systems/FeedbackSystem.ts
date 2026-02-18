import { System } from "@engine/core/System";
import { Graphics, Container, Application } from "pixi.js";
import { GameLogicSystem, GameState } from "./GameLogicSystem";

/**
 * Handles visual feedback for the game, such as the red danger overlay.
 */
export class FeedbackSystem extends System {
    private overlay: Graphics;
    private canvas: HTMLCanvasElement;
    private stage: Container;

    constructor(canvas: HTMLCanvasElement, stage: Container) {
        super(10); // Medium priority
        this.canvas = canvas;
        this.stage = stage;

        // Danger Overlay
        this.overlay = new Graphics();
        this.overlay.zIndex = 2000;
        this.stage.addChild(this.overlay);
    }

    public update(delta: number): void {
        if (!this.world) return;

        const gameLogic = this.world.getSystem(GameLogicSystem);
        if (!gameLogic) return;

        this.overlay.clear();

        const state = gameLogic.getState();
        const dangerLevel = gameLogic.getDangerLevel();
        const maxDanger = gameLogic.getMaxDanger();

        // 1. Danger Feedback (Red Overlay)
        const showOverlay = state === GameState.PLAYING || state === GameState.ROUND_WIN || state === GameState.GAME_OVER;

        if (showOverlay && dangerLevel > 0) {
            const dangerRatio = dangerLevel / maxDanger;

            // Calculate alpha based on danger. 
            // Starts being visible at 20% danger, reaches max at 100% danger.
            let alpha = 0;
            if (dangerRatio > 0.2) {
                alpha = (dangerRatio - 0.2) / 0.8 * 0.4; // Max 0.4 alpha
            }

            // Pulsing effect when danger is high (> 80%)
            if (dangerRatio > 0.8) {
                const pulse = (Math.sin(Date.now() / 100) + 1) / 2;
                alpha += pulse * 0.15;
            }

            if (alpha > 0) {
                // Large rectangle to ensure it covers even if stage is offset/scaled
                this.overlay.rect(-2000, -2000, 6000, 6000);
                this.overlay.fill({ color: 0xFF0000, alpha: alpha });
            }
        }

        if (state === GameState.GAME_WIN || state === GameState.GAME_OVER) {
            // Darken background slightly on end
            this.overlay.rect(-2000, -2000, 6000, 6000);
            this.overlay.fill({ color: 0x000000, alpha: 0.4 });
        }
    }
}
