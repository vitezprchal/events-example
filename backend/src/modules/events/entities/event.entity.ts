import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrderEntity } from '../../orders/entities/order.entity';
import { TicketEntity } from '../../tickets/entities/ticket.entity';

const TICKET_PRICE_PRECISION = 10;
const TICKET_PRICE_SCALE = 2;

const decimalToNumberTransformer: {
  readonly from: (value: string | null) => number;
  readonly to: (value: number) => number;
} = {
  from(value: string | null): number {
    if (value === null) {
      return 0;
    }
    return Number(value);
  },
  to(value: number): number {
    return value;
  },
};

@Entity({ name: 'events' })
@Index('idx_events_start_date', ['startDate'])
export class EventEntity {
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  @Column({ type: 'varchar', length: 255 })
  public name!: string;

  @Column({ type: 'varchar', length: 255 })
  public place!: string;

  @Column({ type: 'timestamp with time zone', name: 'start_date' })
  public startDate!: Date;

  @Column({ type: 'integer', name: 'ticket_count' })
  public ticketCount!: number;

  @Column({ type: 'integer', name: 'available_tickets' })
  public availableTickets!: number;

  @Column({
    type: 'numeric',
    name: 'ticket_price',
    precision: TICKET_PRICE_PRECISION,
    scale: TICKET_PRICE_SCALE,
    transformer: decimalToNumberTransformer,
  })
  public ticketPrice!: number;

  @OneToMany(() => OrderEntity, (order: OrderEntity) => order.event)
  public orders!: OrderEntity[];

  @OneToMany(() => TicketEntity, (ticket: TicketEntity) => ticket.event)
  public tickets!: TicketEntity[];
}
