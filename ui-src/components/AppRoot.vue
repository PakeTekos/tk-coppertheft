<script setup>
import { useNUI } from '@coppertheft/composables/useNUI'
import { getResourceName } from '@coppertheft/utils/fivem'
import { useGame } from '@coppertheft/composables/useGame'

const { handleMessage, isVisible } = useNUI()
const ResourceName = getResourceName()
const { main, destroy, canvasContainer } = useGame()

const messageHandler = (event) => {
	const data = event.data
	if (data.app === ResourceName) {
		handleMessage(data)
	}
}

watch(canvasContainer, (newVal) => {
	if (newVal) {
		main()
	} else {
		destroy()
	}
})

onMounted(() => {
	window.addEventListener('message', messageHandler)
})

onUnmounted(() => {
	window.removeEventListener('message', messageHandler)
})
</script>

<template>
	<div v-if="isVisible" class="canvas-container" ref="canvasContainer"></div>
</template>

<style scoped>
.canvas-container {
	width: 100%;
	height: 100%;
	z-index: 9999;
	display: flex;
	justify-content: center;
	align-items: center;
}
</style>
