import { Module, ValidationPipe } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { APP_FILTER, APP_GUARD, APP_PIPE } from '@nestjs/core';
import { ExceptionsFilter } from './common/error/exception-filter';
import { RateLimitModule } from './common/throttler/throttler.module';
import { AppConfigModule } from './config/config.module';
import { CatalogModule } from './modules/catalog/catalog.module';

@Module({
  imports: [
    AppConfigModule,
    RateLimitModule,
    CatalogModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
    {
      provide: APP_FILTER,
      useClass: ExceptionsFilter,
    },
  ],
})
export class AppModule {}
