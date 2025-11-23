import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Включаем валидацию DTO
  app.useGlobalPipes(new ValidationPipe());

  // Включаем CORS для фронта
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost'],
    credentials: true,
  });

  await app.listen(3000);
  console.log('Backend started on http://localhost:3000');
}
bootstrap();
