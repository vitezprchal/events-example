import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventsController } from './controllers/events.controller';
import { EventEntity } from './entities/event.entity';
import { EventReadService } from './services/event-read.service';
import { EventPurchaseService } from './services/event-purchase.service';
import { OrderEntity } from '../orders/entities/order.entity';
import { TicketEntity } from '../tickets/entities/ticket.entity';
import { OrdersModule } from '../orders/orders.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([EventEntity, OrderEntity, TicketEntity]),
    OrdersModule,
  ],
  controllers: [EventsController],
  providers: [EventReadService, EventPurchaseService],
})
export class EventsModule {}
