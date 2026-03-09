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
	// In dev mode (browser), log the NUI callback instead of sending it to FiveM
	if (getResourceName() === 'web') {
		console.log(`[dev] NUI post → ${event}`, data)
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
