import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,

    // Formatting dto error output
    exceptionFactory: (errors) => {
      const formattedErrors = errors.map((error) => ({
        field: error.property,
        messages: Object.values(error.constraints)
      }))

      return new BadRequestException({
        statusCode: 400,
        message: formattedErrors,
      })
    }
  }))

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
