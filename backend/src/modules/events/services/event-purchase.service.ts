import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { EventEntity } from '../entities/event.entity';
import { OrderEntity } from '../../orders/entities/order.entity';
import { TicketEntity } from '../../tickets/entities/ticket.entity';
import { OrderTicketDto } from '../dto/order-ticket.dto';
import { PurchaseVerificationService } from '../../orders/services/purchase-verification.service';
import { PurchaseResult } from '../../orders/models/purchase-result.model';

const SOLD_OUT_ERROR_MESSAGE = 'Event is sold out';
const PURCHASE_LIMIT = 10;

@Injectable()
export class EventPurchaseService {
  public constructor(
    @InjectRepository(EventEntity)
    private readonly eventRepository: Repository<EventEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,
    @InjectRepository(TicketEntity)
    private readonly ticketRepository: Repository<TicketEntity>,
    private readonly purchaseVerificationService: PurchaseVerificationService,
    private readonly dataSource: DataSource,
  ) {}

  public async purchaseTickets(
    orderTicketDto: OrderTicketDto,
  ): Promise<PurchaseResult> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const event = await queryRunner.manager.findOne(EventEntity, {
        where: { id: orderTicketDto.eventId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!event) {
        throw new NotFoundException('Event not found');
      }

      if (event.availableTickets <= 0) {
        throw new UnprocessableEntityException(SOLD_OUT_ERROR_MESSAGE);
      }

      if (
        orderTicketDto.quantity > PURCHASE_LIMIT ||
        orderTicketDto.quantity < 1
      ) {
        throw new UnprocessableEntityException('Invalid quantity');
      }

      if (event.availableTickets < orderTicketDto.quantity) {
        throw new UnprocessableEntityException('Not enough tickets available');
      }

      await this.purchaseVerificationService.verifyPurchase(
        event.id,
        orderTicketDto.quantity,
      );

      event.availableTickets -= orderTicketDto.quantity;
      await queryRunner.manager.save(EventEntity, event);

      const order = this.orderRepository.create({
        orderNumber: OrderEntity.createOrderNumber(),
        event,
      });

      const savedOrder = await queryRunner.manager.save(OrderEntity, order);

      const tickets = Array.from({ length: orderTicketDto.quantity }, () =>
        this.ticketRepository.create({
          ticketNumber: TicketEntity.createTicketNumber(),
          event,
          order: savedOrder,
        }),
      );

      const savedTickets = await queryRunner.manager.save(
        TicketEntity,
        tickets,
      );

      await queryRunner.commitTransaction();

      return {
        orderId: savedOrder.id,
        orderNumber: savedOrder.orderNumber,
        createdAt: savedOrder.createdAt.toISOString(),
        tickets: savedTickets.map((ticket: TicketEntity) => ({
          id: ticket.id,
          ticketNumber: ticket.ticketNumber,
        })),
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
