import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Ativar ValidationPipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Configurar Swagger
  const config = new DocumentBuilder()
    .setTitle('Cinema CRUD API')
    .setDescription('Documentação da API de gerenciamento de cinema')
    .setVersion('1.0')
    .addTag('cinema')
    .addTag('sala')
    .addTag('filme')
    .addTag('sessao')
    .addTag('ingresso')
    .addTag('pedido')
    .addTag('lanche-combo')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}
bootstrap();
