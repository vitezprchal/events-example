import { randomUUID } from 'crypto';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EventEntity } from '../../events/entities/event.entity';
import { TicketEntity } from '../../tickets/entities/ticket.entity';

const ORDER_NUMBER_PREFIX = 'ORD-';
const ORDER_NUMBER_LENGTH = 12;

@Entity({ name: 'orders' })
@Index('idx_orders_created_at', ['createdAt'])
export class OrderEntity {
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  @Column({ type: 'varchar', length: 128, unique: true, name: 'order_number' })
  public orderNumber!: string;

  @CreateDateColumn({ type: 'timestamp with time zone', name: 'created_at' })
  public createdAt!: Date;

  @ManyToOne(() => EventEntity, (event: EventEntity) => event.orders, {
    nullable: false,
  })
  public event!: EventEntity;

  @OneToMany(() => TicketEntity, (ticket: TicketEntity) => ticket.order, {
    cascade: true,
  })
  public tickets!: TicketEntity[];

  public static createOrderNumber(): string {
    const uniquePart = randomUUID()
      .replace(/-/g, '')
      .slice(0, ORDER_NUMBER_LENGTH)
      .toUpperCase();
    return `${ORDER_NUMBER_PREFIX}${uniquePart}`;
  }
}
