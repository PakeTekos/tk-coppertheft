type ResizeListener = (width: number, height: number) => void;

export class ResizeSystem {
	private static listeners: Set<ResizeListener> = new Set();
	private static _width: number = window.innerWidth;
	private static _height: number = window.innerHeight;

	static get width() { return this._width; }
	static get height() { return this._height; }

	static init() {
		window.addEventListener('resize', this.onResize);
		// Initial set
		this.onResize();
	}

	static shutdown() {
		window.removeEventListener('resize', this.onResize);
		this.listeners.clear();
	}

	static subscribe(listener: ResizeListener) {
		this.listeners.add(listener);
		// Optionnel : appeler tout de suite pour initialiser le component
		listener(this._width, this._height);
	}

	static unsubscribe(listener: ResizeListener) {
		this.listeners.delete(listener);
	}

	private static onResize = () => {
		this._width = window.innerWidth;
		this._height = window.innerHeight;

		// Notify all listeners
		for (const listener of this.listeners) {
			listener(this._width, this._height);
		}
	}
}
