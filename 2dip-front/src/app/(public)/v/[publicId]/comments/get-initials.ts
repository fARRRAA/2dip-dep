export function getInitials(fullName: string): string {
	if (!fullName || fullName.trim() === '') {
		return 'A'
	}
	
	const words = fullName.trim().split(' ').filter(word => word.length > 0)
	
	if (words.length === 0) {
		return 'A'
	}
	
	if (words.length === 1) {
		return words[0][0].toUpperCase()
	}
	
	// Если есть несколько слов, берем первые буквы первого и последнего слова
	return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
}
