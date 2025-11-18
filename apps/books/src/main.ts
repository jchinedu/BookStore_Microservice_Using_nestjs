import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { BooksAppModule } from './books.module';
import { BooksModule } from './books/books.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    BooksModule, 
    {
      transport: Transport.TCP,
      options: {
        port:3002,
      },
    },
  );
  await app.listen();
}
bootstrap();
