export function getRandomColor(identifier: string): string {
	// Генерируем хеш из идентификатора для стабильного цвета
	let hash = 0
	for (let i = 0; i < identifier.length; i++) {
		hash = identifier.charCodeAt(i) + ((hash << 5) - hash)
	}
	
	// Преобразуем хеш в цвет
	const hue = Math.abs(hash) % 360
	const saturation = 60 + (Math.abs(hash) % 30) // 60-90%
	const lightness = 45 + (Math.abs(hash) % 20) // 45-65%
	
	return `hsl(${hue}, ${saturation}%, ${lightness}%)`
}

export function getInitials(name?: string): string {
	if (!name || name.trim() === '') return 'U'
	return name.charAt(0).toUpperCase()
}
