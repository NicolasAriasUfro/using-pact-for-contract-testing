import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {ValidationPipe} from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
      new ValidationPipe({
            transform: true,
            whitelist: true,
            forbidNonWhitelisted: true,
            validationError: {
                target: false,
            },
        }),
    );
    console.log("Listening on port", process.env.PORT ?? 8080);
    await app.listen(process.env.PORT ?? 8080);
}
bootstrap();
