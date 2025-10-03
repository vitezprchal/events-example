import { randomUUID } from 'crypto';
import {
  Column,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EventEntity } from '../../events/entities/event.entity';
import { OrderEntity } from '../../orders/entities/order.entity';

const TICKET_NUMBER_PREFIX = 'TCK-';
const TICKET_NUMBER_LENGTH = 12;

@Entity({ name: 'tickets' })
@Index('idx_tickets_ticket_number', ['ticketNumber'], { unique: true })
export class TicketEntity {
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  @Column({ type: 'varchar', length: 128, name: 'ticket_number', unique: true })
  public ticketNumber!: string;

  @ManyToOne(() => EventEntity, (event: EventEntity) => event.tickets, {
    nullable: false,
  })
  public event!: EventEntity;

  @ManyToOne(() => OrderEntity, (order: OrderEntity) => order.tickets, {
    nullable: false,
  })
  public order!: OrderEntity;

  public static createTicketNumber(): string {
    const uniquePart = randomUUID()
      .replace(/-/g, '')
      .slice(0, TICKET_NUMBER_LENGTH)
      .toUpperCase();
    return `${TICKET_NUMBER_PREFIX}${uniquePart}`;
  }
}
