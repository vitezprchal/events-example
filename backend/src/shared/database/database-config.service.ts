import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DataSourceOptions } from 'typeorm';
import { EventEntity } from '../../modules/events/entities/event.entity';
import { OrderEntity } from '../../modules/orders/entities/order.entity';
import { TicketEntity } from '../../modules/tickets/entities/ticket.entity';

@Injectable()
export class DatabaseConfigService {
  public constructor(private readonly configService: ConfigService) {}

  public createTypeOrmOptions(): DataSourceOptions {
    return {
      type: 'postgres',
      host: this.configService.get<string>('DATABASE_HOST'),
      port: this.configService.get<number>('DATABASE_PORT'),
      database: this.configService.get<string>('DATABASE_NAME'),
      username: this.configService.get<string>('DATABASE_USER'),
      password: this.configService.get<string>('DATABASE_PASSWORD'),
      entities: [EventEntity, OrderEntity, TicketEntity],
      synchronize: false,
      migrations: ['dist/migrations/*.js'],
    };
  }
}
