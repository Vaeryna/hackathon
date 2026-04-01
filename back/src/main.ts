import {ValidationPipe} from '@nestjs/common';
import {NestFactory} from '@nestjs/core';
import {DocumentBuilder, SwaggerModule} from '@nestjs/swagger';
import 'dotenv/config';
import {AppModule} from './app.module';

async function bootstrap() {
    if (!process.env.JWT_SECRET) {
        throw new Error('❌ JWT_SECRET is not defined. Check your .env file.');
    }

    const app = await NestFactory.create(AppModule, {
        bodyParser: false, // DÉSACTIVE le body parser par défaut
    });

    // Enable CORS for frontend communication
    app.enableCors({
        origin: ['http://localhost:3000', 'chrome-extension://*'],
        credentials: true,
    });

    // Middleware qui capture le stream brut et nettoie
    app.use((req: any, res: any, next: any) => {
        let data = '';

        req.on('data', (chunk: Buffer) => {
            data += chunk.toString('utf-8').replace(/[\x00-\x1F\x7F]/g, '');
        });

        req.on('end', () => {
            try {
                req.body = data ? JSON.parse(data) : {};
                next();
            } catch (err: any) {
                res.status(400).json({error: 'Invalid JSON'});
            }
        });
    });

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
