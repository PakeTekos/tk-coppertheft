import { System } from "@engine/core/System";
import { InputSystem } from "@engine/systems/InputSystem";
import { PhysicsComponent } from "@engine/components/PhysicsComponent";
import { TransformComponent } from "@engine/components/TransformComponent";
import { VoltmeterComponent } from "../Components/VoltmeterComponent";
import { GameLogicSystem, GameState } from "./GameLogicSystem";

export class VoltmeterSystem extends System {
    private upwardVelocity: number = 0.04;
    private downwardGravity: number = 0.02;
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

        // Only allow movement if game is playing
        if (gameLogic.getState() !== GameState.PLAYING) {
            // Optional: You might want to let gravity apply even when not playing 
            // but for now we'll just freeze it or let it settle.
            return;
        }

        const entities = this.world.getEntitiesWith(VoltmeterComponent, PhysicsComponent, TransformComponent);
        for (const entity of entities) {
            const physics = entity.getComponent(PhysicsComponent)!;
            const transform = entity.getComponent(TransformComponent)!;

            if (inputSystem.isKeyDown('Space')) {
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
