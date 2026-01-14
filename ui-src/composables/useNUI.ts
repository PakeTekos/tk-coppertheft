import { ref } from 'vue'

const isVisible = ref(false)

export const useNUI = () => {
	const setVisible = (value: boolean) => {
		isVisible.value = value
	}

	const open = (data: any) => {
		setVisible(true)
	}
	const close = () => {
		setVisible(false)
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