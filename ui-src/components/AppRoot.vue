<script setup>
import { useNUI } from '@coppertheft/composables/useNUI'
import { getResourceName } from '@coppertheft/utils/fivem'
import Game from './Game.vue'

const { handleMessage, isVisible } = useNUI()

const ResourceName = getResourceName()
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
	<div v-if="isVisible" class="wrapper">
		<div class="container">
			<Game />
		</div>
	</div>
</template>

<style scoped>
.wrapper {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	display: flex;
	justify-content: center;
	align-items: center;
}
</style>
