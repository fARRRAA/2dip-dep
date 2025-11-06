import { STATIC_URL } from '@/constants/constants'

export function getStaticUrl(url: string | null | undefined): string {
	// If URL is empty, null, or undefined, return empty string
	if (!url || typeof url !== 'string' || url.trim() === '') {
		return ''
	}
	
	// If the URL already starts with http/https, return as-is
	if (url.startsWith('http://') || url.startsWith('https://')) {
		return url
	}
	
	if (url.startsWith('/')) {
		return `${STATIC_URL}${url}`
	}
	
	if (url.includes('_thumbnail.jpg') || url.includes('_thumbnail.png')) {
		return `${STATIC_URL}/uploads/thumbnails/${url}`
	}
	
	if (url.match(/^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|gif|webp)$/i) && !url.startsWith('/')) {
		if (url.includes('avatar') || url.includes('photo-')) {
			return `${STATIC_URL}/uploads/avatars/${url}`
		}
		if (url.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
			return `${STATIC_URL}/uploads/thumbnails/${url}`
		}
	}
	
	return `${STATIC_URL}/${url}`
}
