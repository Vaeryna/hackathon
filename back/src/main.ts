import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as bodyParser from 'body-parser';
import 'dotenv/config';
import { AppModule } from './app.module';

async function bootstrap() {
  if (!process.env.JWT_SECRET) {
    throw new Error('❌ JWT_SECRET is not defined. Check your .env file.');
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error(
      '❌ ANTHROPIC_API_KEY is not defined. Check your .env file.',
    );
  }

  const app = await NestFactory.create(AppModule);

  // Enable CORS for frontend communication
  app.enableCors({
    origin: ['http://localhost:3000', 'chrome-extension://*'],
    credentials: true,
  });

  app.use('/reports/text', bodyParser.text({ type: 'text/plain' }));
  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('API')
    .setDescription("Documentation de l'API")
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    deepScanRoutes: true,
  });
  SwaggerModule.setup('api', app, document);

  await app.listen(8080);
}
bootstrap();
