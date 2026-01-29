import { ref } from 'vue'
import { useGame } from './useGame'

const isVisible = ref(false)
const { main, destroy } = useGame()

export const useNUI = () => {
	const setVisible = (value: boolean) => {
		isVisible.value = value
	}

	const open = (data: any) => {
		setVisible(true);
		main();
	}
	const close = () => {
		setVisible(false);
		destroy();
	}

	const handleMessage = (data: any) => {
		if (!data || !data.action) return

		switch (data.action) {
			case "open":
				open(data)
				break
			case "close":
				close()
				break
		}
	}

	return {
		handleMessage,
		isVisible
	}
}