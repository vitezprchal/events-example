import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { EventReadService } from '../services/event-read.service';
import { EventPurchaseService } from '../services/event-purchase.service';
import { OrderTicketDto } from '../dto/order-ticket.dto';
import { EventResponse } from '../models/event-response.model';
import { PurchaseResult } from '../../orders/models/purchase-result.model';

@Controller('events')
export class EventsController {
  public constructor(
    private readonly eventReadService: EventReadService,
    private readonly eventPurchaseService: EventPurchaseService,
  ) {}

  @Get()
  public async listEvents(): Promise<EventResponse[]> {
    return this.eventReadService.listEvents();
  }

  @Post('purchase')
  @HttpCode(HttpStatus.CREATED)
  public async purchaseTickets(
    @Body() orderTicketDto: OrderTicketDto,
  ): Promise<PurchaseResult> {
    return this.eventPurchaseService.purchaseTickets(orderTicketDto);
  }

  @Get('admin/test')
  public async adminTest(): Promise<{ status: string }> {
    return { status: 'ok' };
  }
}
