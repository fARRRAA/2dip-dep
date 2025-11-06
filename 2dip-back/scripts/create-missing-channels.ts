import { PrismaService } from '../src/prisma.service'

async function createMissingChannels() {
	const prisma = new PrismaService()
	
	try {
		// Find all users without channels
		const usersWithoutChannels = await prisma.user.findMany({
			where: {
				channel: null
			}
		})

		console.log(`Found ${usersWithoutChannels.length} users without channels`)

		// Create channels for users who don't have them
		for (const user of usersWithoutChannels) {
			await prisma.user.update({
				where: { id: user.id },
				data: {
					channel: {
						create: {
							slug: `channel-${user.id}-${Date.now()}`,
							description: 'Welcome to my channel!'
						}
					}
				}
			})
			console.log(`Created channel for user: ${user.email}`)
		}

		console.log('Migration completed successfully!')
	} catch (error) {
		console.error('Migration failed:', error)
	} finally {
		await prisma.$disconnect()
	}
}

createMissingChannels()

