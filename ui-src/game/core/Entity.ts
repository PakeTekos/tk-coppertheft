import { Container } from 'pixi.js';
import { Component } from './Component';

export class Entity {
	public id: string = crypto.randomUUID();
	public container: Container = new Container();
	public components: Component[] = [];
	public isDestroyed: boolean = false;

	constructor(name: string = "Entity") {
		this.container.label = name;
	}

	get x(): number { return this.container.x; }
	set x(value: number) { this.container.x = value; }

	get y(): number { return this.container.y; }
	set y(value: number) { this.container.y = value; }

	setPosition(x: number, y: number): Entity {
		this.container.x = x;
		this.container.y = y;
		return this;
	}

	setSize(width: number, height: number): Entity {
		this.container.width = width;
		this.container.height = height;
		return this;
	}

	addComponent(component: Component): Entity {
		component.attach(this);
		this.components.push(component);
		return this;
	}

	getComponent<T extends Component>(type: new (...args: any[]) => T): T | undefined {
		return this.components.find(c => c instanceof type) as T;
	}

	update(delta: number) {
		if (this.isDestroyed) return;

		for (const component of this.components) {
			component.update(delta);
		}
	}

	destroy() {
		if (this.isDestroyed) return;

		this.isDestroyed = true;
		this.components.forEach(c => c.destroy());
		this.container.destroy();
	}
}
