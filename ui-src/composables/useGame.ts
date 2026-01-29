import { ref } from 'vue';
import { Game } from '@engine/core/Game';
import { MainScene } from '../game/MainScene/Scene';

const canvasContainer = ref<HTMLElement | null>(null);
let game: Game | null = null;
let currentScene: MainScene | null = null;

export const useGame = () => {
	const main = async () => {
		if (!canvasContainer.value) return;

		game = new Game();
		await game.init(canvasContainer.value, { resizeToFit: true });

		try {
			currentScene = new MainScene();
			await currentScene.enter(game);
		} catch (e) {
			console.error("Failed to initialize game assets:", e);
		}
	}

	const destroy = () => {
		if (game) {
			game.cleanUp();
			game = null;
		}
	}

	return {
		canvasContainer,
		destroy,
		main,
	};
};
