import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEntity } from '../entities/event.entity';
import { EventResponse } from '../models/event-response.model';

@Injectable()
export class EventReadService {
  public constructor(
    @InjectRepository(EventEntity)
    private readonly eventRepository: Repository<EventEntity>,
  ) {}

  public async listEvents(): Promise<EventResponse[]> {
    const events = await this.eventRepository.find({
      order: { startDate: 'ASC' },
    });
    return events.map((event: EventEntity) => this.mapEvent(event));
  }

  private mapEvent(event: EventEntity): EventResponse {
    const ticketsSold = event.ticketCount - event.availableTickets;
    return {
      id: event.id,
      name: event.name,
      place: event.place,
      startDate: event.startDate.toISOString(),
      ticketCount: event.ticketCount,
      ticketPrice: event.ticketPrice,
      ticketsSold,
      ticketsRemaining: event.availableTickets,
    };
  }
}
