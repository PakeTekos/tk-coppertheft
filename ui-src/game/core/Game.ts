import { Application, Ticker, Assets, Sprite } from 'pixi.js';
import { Entity } from './Entity';
import { InputSystem } from '../systems/InputSystem';
import { ResizeSystem } from '../systems/ResizeSystem';

export class Game {
	public app: Application;
	public entities: Entity[] = [];
	private isInitialized: boolean = false;

	constructor() {
		this.app = new Application();
	}

	async init(canvasContainer: HTMLElement) {
		if (this.isInitialized) return;

		await this.app.init({
			resizeTo: canvasContainer,
			backgroundAlpha: 0,
			resolution: window.devicePixelRatio || 1,
			autoDensity: true,
			antialias: true,
			preference: 'webgl',
		});

		canvasContainer.appendChild(this.app.canvas);

		// Initialize Systems
		InputSystem.init();
		ResizeSystem.init();

		// Assets init if needed here or externally
		await Assets.init();

		// Start Loop
		this.app.ticker.add(this.update.bind(this));

		this.isInitialized = true;
	}

	addEntity(entity: Entity) {
		this.entities.push(entity);
		this.app.stage.addChild(entity.container);
	}

	removeEntity(entity: Entity) {
		entity.destroy();
		this.app.stage.removeChild(entity.container);
		// Note: Actual removal from this.entities array happens in update loop 
		// if we mark isDestroyed, but here we force immediate cleanup if needed
		const index = this.entities.indexOf(entity);
		if (index !== -1) {
			this.entities.splice(index, 1);
		}
	}

	removeAllEntities() {
		// Create a copy to iterate safely
		[...this.entities].forEach(e => this.removeEntity(e));
	}

	update(ticker: Ticker) {
		const delta = ticker.deltaTime;

		// Loop backwards to allow removal
		for (let i = this.entities.length - 1; i >= 0; i--) {
			const entity = this.entities[i];

			if (entity.isDestroyed) {
				this.entities.splice(i, 1);
				continue;
			}

			entity.update(delta);
		}
	}

	cleanUp() {
		InputSystem.shutdown();
		ResizeSystem.shutdown();
		this.entities.forEach(e => e.destroy());
		this.entities = [];
		this.app.destroy(true, { children: true });
		this.isInitialized = false;
	}
}
