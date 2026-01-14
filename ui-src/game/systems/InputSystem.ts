export class InputSystem {
	private static keys: Set<string> = new Set();

	static init() {
		window.addEventListener('keydown', this.onKeyDown);
		window.addEventListener('keyup', this.onKeyUp);
	}

	static shutdown() {
		window.removeEventListener('keydown', this.onKeyDown);
		window.removeEventListener('keyup', this.onKeyUp);
		this.keys.clear();
	}

	private static onKeyDown = (e: KeyboardEvent) => {
		InputSystem.keys.add(e.code);
	}

	private static onKeyUp = (e: KeyboardEvent) => {
		InputSystem.keys.delete(e.code);
	}

	static isKeyDown(code: string): boolean {
		return this.keys.has(code);
	}
}
