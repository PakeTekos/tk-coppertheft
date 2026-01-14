import { Entity } from './Entity';

export abstract class Component {
	public entity: Entity | null = null;

	// Called when the component is added to an entity
	attach(entity: Entity) {
		this.entity = entity;
		this.onAttach();
	}

	// Lifecycle methods
	onAttach() { }

	// delta is in seconds or ms depending on ticker, usually scalar (1 = 60fps) or ms
	// We will assume delta is a scalar multiplier for now (Pixi Ticker default)
	update(delta: number) { }

	destroy() {
		this.onDestroy();
	}

	onDestroy() { }
}
