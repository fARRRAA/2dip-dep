import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function testVideo() {
  try {
    // Проверяем, есть ли видео с таким publicId
    const video = await prisma.video.findUnique({
      where: { publicId: 'o7IVJl-jKe' },
      include: {
        channel: {
          include: {
            user: true
          }
        }
      }
    })

    if (video) {
      console.log('Видео найдено:')

    } else {
      
      // Показываем все доступные видео
      const allVideos = await prisma.video.findMany({
        select: {
          publicId: true,
          title: true,
          accessStatus: true,
          isPublic: true
        },
        take: 10
      })
      
      allVideos.forEach(v => {
        console.log(`- ${v.publicId}: ${v.title} (${v.accessStatus}, isPublic: ${v.isPublic})`)
      })
    }
  } catch (error) {
    console.error('Ошибка:', error)
  } finally {
    await prisma.$disconnect()
  }
}

testVideo()






