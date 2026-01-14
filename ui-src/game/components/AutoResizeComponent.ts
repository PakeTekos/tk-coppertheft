import { Component } from '../core/Component';
import { ResizeSystem } from '../systems/ResizeSystem';

// La logique prend l'entité concernée + les dimensions
type AutoResizeLogic = (entity: any, width: number, height: number) => void;
type SystemResizeCallback = (width: number, height: number) => void;

export class AutoResizeComponent extends Component {
	private resizeLogic: AutoResizeLogic;
	// Bound function to preserve 'this' context when passing to System
	private boundHandler: SystemResizeCallback;

	// On passe une fonction lambda qui définit COMMENT l'entité doit réagir
	constructor(logic: AutoResizeLogic) {
		super();
		this.resizeLogic = logic;

		// On prépare le handler
		this.boundHandler = (w, h) => {
			if (this.entity) {
				this.resizeLogic(this.entity, w, h);
			}
		};
	}

	onAttach() {
		ResizeSystem.subscribe(this.boundHandler);
	}

	onDestroy() {
		ResizeSystem.unsubscribe(this.boundHandler);
	}
}
