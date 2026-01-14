import { Component } from '../core/Component';
import { InputSystem } from '../systems/InputSystem';

export class PlayerController extends Component {
	private speed: number = 5;

	constructor(speed: number = 5) {
		super();
		this.speed = speed;
	}

	update(delta: number) {
		if (!this.entity) return;

		// // Move entity based on input
		// if (InputSystem.isKeyDown('ArrowRight') || InputSystem.isKeyDown('KeyD')) {
		// 	this.entity.container.x += this.speed * delta;
		// }
		// if (InputSystem.isKeyDown('ArrowLeft') || InputSystem.isKeyDown('KeyA')) {
		// 	this.entity.container.x -= this.speed * delta;
		// }
		// if (InputSystem.isKeyDown('ArrowUp') || InputSystem.isKeyDown('KeyW')) {
		// 	this.entity.container.y -= this.speed * delta;
		// }
		// if (InputSystem.isKeyDown('ArrowDown') || InputSystem.isKeyDown('KeyS')) {
		// 	this.entity.container.y += this.speed * delta;
		// }
	}
}
