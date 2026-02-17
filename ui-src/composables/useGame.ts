import { ref } from 'vue';
import { Game } from '@engine/core/Game';
import { MainScene } from '../game/MainScene/Scene';

const canvasContainer = ref<HTMLElement | null>(null);
let game: Game | null = null;
let currentScene: MainScene | null = null;
let isLoading = false;

export const useGame = () => {
	const main = async () => {
		if (!canvasContainer.value || isLoading) return;
		isLoading = true;

		// Cleanup existing just in case
		if (game) {
			game.cleanUp();
			game = null;
		}

		game = new Game();
		try {
			await game.init(canvasContainer.value, { resizeToFit: true });
			currentScene = new MainScene();
			await currentScene.enter(game);
		} catch (e) {
			console.error("Failed to initialize game assets:", e);
		} finally {
			isLoading = false;
		}
	}

	const destroy = () => {
		if (game) {
			game.cleanUp();
			game = null;
		}
		currentScene = null;
		isLoading = false;
	}

	return {
		canvasContainer,
		destroy,
		main,
	};
};
