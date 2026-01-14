<script setup>
import { useNUI } from '@gangactivities/composables/useNUI'
import { getResourceName } from '@gangactivities/utils/fivem'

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
	<div v-if="isVisible">Hello World</div>
</template>
