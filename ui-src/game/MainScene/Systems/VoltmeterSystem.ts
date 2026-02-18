import { System } from "@engine/core/System";
import { InputSystem } from "@engine/systems/InputSystem";
import { PhysicsComponent } from "@engine/components/PhysicsComponent";
import { TransformComponent } from "@engine/components/TransformComponent";
import { VoltmeterComponent } from "../Components/VoltmeterComponent";
import { GameLogicSystem, GameState } from "./GameLogicSystem";

export class VoltmeterSystem extends System {
    private upwardVelocity: number = 0.05;
    private downwardGravity: number = 0.05;
    private minRotation: number = -Math.PI / 2;
    private maxRotation: number = Math.PI / 2;

    constructor() {
        super(100); // High priority
    }

    update(delta: number): void {
        if (!this.world) return;

        const inputSystem = this.world.getSystem(InputSystem);
        const gameLogic = this.world.getSystem(GameLogicSystem);
        if (!inputSystem || !gameLogic) return;

        // Always run for all states except IDLE to ensure gravity and clamping
        const state = gameLogic.getState();
        if (state === GameState.IDLE) {
            return;
        }

        const entities = this.world.getEntitiesWith(VoltmeterComponent, PhysicsComponent, TransformComponent);
        for (const entity of entities) {
            const physics = entity.getComponent(PhysicsComponent)!;
            const transform = entity.getComponent(TransformComponent)!;

            const canControl = state === GameState.PLAYING || state === GameState.ROUND_WIN;
            if (canControl && inputSystem.isKeyDown('Space')) {
                // Go Up
                if (transform.rotation < this.maxRotation) {
                    physics.angularVelocity = this.upwardVelocity;
                } else {
                    transform.rotation = this.maxRotation;
                    physics.angularVelocity = 0;
                }
            } else {
                // Go Down (Gravity)
                if (transform.rotation > this.minRotation) {
                    physics.angularVelocity = -this.downwardGravity;
                } else {
                    // Hard Stop at bottom
                    transform.rotation = this.minRotation;
                    physics.angularVelocity = 0;
                }
            }
        }
    }
}
