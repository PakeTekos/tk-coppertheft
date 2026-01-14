import { Sprite, Texture } from 'pixi.js';
import { Component } from '../core/Component';

export class SpriteComponent extends Component {
	public sprite: Sprite;

	constructor(texture: Texture) {
		super();
		this.sprite = new Sprite(texture);
		this.sprite.anchor.set(0.5);
	}

	onAttach() {
		if (this.entity) {
			this.entity.container.addChild(this.sprite);
		}
	}

	onDestroy() {
		if (this.entity) {
			this.entity.container.removeChild(this.sprite);
		}
		this.sprite.destroy();
	}
}
