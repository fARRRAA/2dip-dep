import { faker } from '@faker-js/faker'
import { PrismaClient } from '@prisma/client'
import { hash } from 'argon2'
import { nanoid } from 'nanoid'
import { CHANNELS } from './channels.data'
import { VIDEOS } from './videos.data'

const prisma = new PrismaClient()

async function main() {
	console.log('Начало заполнения базы данных альтернативными данными...')

	// Массивы для хранения созданных пользователей и каналов
	const users = []
	const channelSlugToId: { [key: string]: string } = {}

	// Создаём каналы и пользователей
	console.log('Создание каналов и пользователей...')
	for (const channel of CHANNELS) {
		const password = '123456'
		const hashedPassword = await hash(password)

		const email = `${channel.slug}@test.com`

		// Проверяем, существует ли уже пользователь с таким email
		const existingUser = await prisma.user.findUnique({
			where: { email: email }
		})

		if (existingUser) {
			console.log(`Пользователь с email ${email} уже существует, пропускаем...`)
			const existingChannel = await prisma.channel.findFirst({
				where: { slug: channel.slug }
			})
			if (existingChannel) {
				channelSlugToId[channel.slug] = existingChannel.id
			}
			continue
		}

		const user = await prisma.user.create({
			data: {
				name: channel.name,
				email: email,
				password: hashedPassword,
				role: 'USER'
			}
		})

		const createdChannel = await prisma.channel.create({
			data: {
				slug: channel.slug,
				description: channel.description || '',
				avatarUrl: channel.avatarUrl || '',
				bannerUrl: channel.bannerUrl || '',
				isVerified: channel.isVerified || false,
				user: {
					connect: { id: user.id }
				}
			}
		})

		users.push(user)
		channelSlugToId[channel.slug] = createdChannel.id
		console.log(`Создан канал: ${channel.name} (${channel.slug})`)
	}
	console.log('Каналы и пользователи созданы.')

	// Создаём видео
	console.log('Создание видео...')
	let createdVideosCount = 0
	for (const videoData of VIDEOS) {
		// Получаем channelId из channelSlug
		const channelId = channelSlugToId[videoData.channelSlug]

		if (!channelId) {
			console.warn(
				`Канал с slug '${videoData.channelSlug}' не найден. Видео '${videoData.title}' пропущено.`
			)
			continue
		}

		// Генерируем случайную дату создания (от 0 до 365 дней назад)
		const createdAt = faker.date.between({
			from: faker.date.recent({
				days: 365
			}),
			to: new Date()
		})

		// Генерируем случайное количество просмотров (от 100 до 10000)
		const viewsCount = videoData.viewsCount || faker.number.int({ min: 100, max: 10000 })

		// Генерируем случайное имя файла, если не указано
		const videoFileName = videoData.videoFileName || `${nanoid(10)}.mp4`

		// Создаём видео
		const video = await prisma.video.create({
			data: {
				publicId: nanoid(10),
				title: videoData.title,
				description: videoData.description || '',
				thumbnailUrl: videoData.thumbnailUrl || '',
				videoFileName: videoFileName,
				maxResolution: videoData.maxResolution,
				viewsCount: viewsCount,
				isPublic: videoData.isPublic || false,
				accessStatus: 'PUBLIC',
				channelId: channelId,
				createdAt: createdAt,
				tags: {
					connectOrCreate: videoData.tags?.map(tagName => ({
						where: { name: tagName },
						create: { name: tagName }
					}))
				}
			}
		})

		createdVideosCount++
		console.log(`Видео ${createdVideosCount}/${VIDEOS.length}: '${video.title}' создано.`)
	}
	console.log(`Видео созданы. Всего: ${createdVideosCount}`)

	console.log('Заполнение базы данных завершено успешно.')
	console.log(`Создано каналов: ${Object.keys(channelSlugToId).length}`)
	console.log(`Создано видео: ${createdVideosCount}`)
}

main()
	.catch(e => {
		console.error('Ошибка при заполнении базы данных:', e)
		process.exit(1)
	})
	.finally(async () => {
		await prisma.$disconnect()
	})

