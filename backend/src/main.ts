import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.FRONTEND_URL ?? '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true
    })
  );

  const configuracao = new DocumentBuilder()
    .setTitle('Recicla Entulhos API')
    .setDescription('API para gerenciamento de caçambas e locações')
    .setVersion('1.0.0')
    .build();

  const documento = SwaggerModule.createDocument(app, configuracao);
  SwaggerModule.setup('docs', app, documento);

  const porta = process.env.PORT ? Number(process.env.PORT) : 3001;
  await app.listen(porta);
  console.log(`API rodando em http://localhost:${porta}`);
}

bootstrap();
