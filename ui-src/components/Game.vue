<template>
	<div ref="canvasContainer"></div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { Application, Assets, Sprite } from 'pixi.js';
import boxBg from '@coppertheft/assets/img/box_bg.png';

const canvasContainer = ref(null);
let app = null;

const addBackground = async () => {
	try {
		const texture = await Assets.load(boxBg);
		const background = new Sprite(texture);
		background.width = app.screen.width;
		background.height = app.screen.height;

		app.stage.addChild(background);
	} catch (e) {
		console.error("Failed to load texture:", e);
	}

	// 2. Ajouter le canvas généré au DOM de Vue
	if (canvasContainer.value) {
		canvasContainer.value.appendChild(app.canvas);
	}
}

onMounted(async () => {
	// 1. Initialisation de l'application Pixi
	app = new Application();

	await app.init({
		width: 800,
		height: 600,
		backgroundAlpha: 0,
		antialias: true,
		preference: 'webgl',
	});

	// Si le composant a été démonté pendant l'init, on nettoie tout de suite
	if (!canvasContainer.value) {
		app.destroy(true, { children: true });
		return;
	}

	await Assets.init();
	await addBackground();

	// 3. La Boucle de Jeu (Ticker)
	app.ticker.add((ticker) => {
	});
});

// Nettoyage impératif pour éviter les fuites de mémoire dans FiveM
onUnmounted(() => {
	if (app) {
		// true = détruit aussi le canvas HTML et le contexte WebGL
		app.destroy(true, { children: true });
	}
});
</script>

<style scoped></style>