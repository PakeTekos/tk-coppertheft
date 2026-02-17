<script setup>
import { useNUI } from '@coppertheft/composables/useNUI'
import { getResourceName } from '@coppertheft/utils/fivem'
import { useGame } from '@coppertheft/composables/useGame'

const { handleMessage, isVisible } = useNUI()
const ResourceName = getResourceName()
const { canvasContainer } = useGame()

const messageHandler = (event) => {
	const data = event.data
	if (data.app === ResourceName) {
		handleMessage(data)
	}
}

onMounted(() => {
	window.addEventListener('message', messageHandler)
})

onUnmounted(() => {
	window.removeEventListener('message', messageHandler)
})
</script>

<template>
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<link href="https://fonts.googleapis.com/css2?family=Lacquer&display=swap" rel="stylesheet">

	<div v-show="isVisible" class="canvas-container" ref="canvasContainer"></div>
</template>

<style scoped>
.canvas-container {
	width: 100%;
	height: 100%;
	z-index: 9999;
	position: absolute;
}
</style>
