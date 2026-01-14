/**
 * Safely retrieves the resource name.
 * Works In-Game AND in Browser (Dev).
 */
export const getResourceName = (): string => {
	if ((window as any).GetParentResourceName) {
		return (window as any).GetParentResourceName()
	}

	return 'web'
}

export const post = async (event: string, data: any) => {
	if (getResourceName() === 'web') {
		console.log(`https://${getResourceName()}/${event}`)
		console.log(data)
		return
	}
	const response = await fetch(`https://${getResourceName()}/${event}`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	})
	return await response.json()
}
