import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { helmetConfig } from './common/helmet/config';
import { validationPipeConfig } from './common/pipes/validation.config';
import { requestLimits } from './common/express/config';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
  app.getHttpAdapter().getInstance().disable('x-powered-by');
  app.use(requestLimits);
  app.useGlobalPipes(new ValidationPipe(validationPipeConfig));
  app.use(helmetConfig);
  app.enableCors();
  app.enableVersioning();

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
