import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventsModule } from './modules/events/events.module';
import { DatabaseModule } from './shared/database/database.module';
import { validateEnvironment } from './shared/config/environment.validation';
import { OrdersModule } from './modules/orders/orders.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnvironment,
    }),
    DatabaseModule,
    EventsModule,
    OrdersModule,
  ],
})
export class AppModule {}
