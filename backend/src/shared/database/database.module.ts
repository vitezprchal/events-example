import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { EventEntity } from '../../modules/events/entities/event.entity';
import { OrderEntity } from '../../modules/orders/entities/order.entity';
import { TicketEntity } from '../../modules/tickets/entities/ticket.entity';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: configService.get<number>('DATABASE_PORT'),
        database: configService.get<string>('DATABASE_NAME'),
        username: configService.get<string>('DATABASE_USER'),
        password: configService.get<string>('DATABASE_PASSWORD'),
        entities: [EventEntity, OrderEntity, TicketEntity],
        synchronize: false,
        migrationsRun: true,
        migrations: ['dist/shared/database/migrations/*.js'],
      }),
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
