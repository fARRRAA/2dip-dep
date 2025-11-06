import { NestFactory } from '@nestjs/core'
import { AppModule } from '../src/app.module'
import { AdminSeederService } from '../src/seeder/admin-seeder.service'

async function bootstrap() {
	const app = await NestFactory.createApplicationContext(AppModule)
	
	const adminSeeder = app.get(AdminSeederService)
	
	try {
		await adminSeeder.createFirstAdmin()
	} catch (error) {
	} finally {
		await app.close()
	}
}

bootstrap()

