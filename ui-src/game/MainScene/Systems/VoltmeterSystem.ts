import { System } from "@engine/core/System";
import { InputSystem } from "@engine/systems/InputSystem";
import { PhysicsComponent } from "@engine/components/PhysicsComponent";
import { TransformComponent } from "@engine/components/TransformComponent";
import { VoltmeterComponent } from "../Components/VoltmeterComponent";

export class VoltmeterSystem extends System {
    private upwardVelocity: number = 0.04;

    constructor() {
        super(100); // High priority
    }

    update(delta: number): void {
        if (!this.world) return;

        const inputSystem = this.world.getSystem(InputSystem);
        if (!inputSystem) return;

        const entities = this.world.getEntitiesWith(VoltmeterComponent, PhysicsComponent, TransformComponent);
        for (const entity of entities) {
            const physics = entity.getComponent(PhysicsComponent)!;
            const transform = entity.getComponent(TransformComponent)!;

            if (inputSystem.isKeyDown('Space')) {
                // Constant upward push while holding
                // Only apply if we are below the max angle (e.g., 90 degrees)
                if (transform.rotation < Math.PI / 2) {
                    physics.angularVelocity = this.upwardVelocity;
                } else {
                    // Cap at 90 degrees and stop upward momentum
                    transform.rotation = Math.PI / 2;
                    if (physics.angularVelocity > 0) physics.angularVelocity = 0;
                }
            }
        }
    }
}
