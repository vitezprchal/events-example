import { randomUUID } from 'crypto';
import { ConfigModule } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { EventEntity } from '../../../modules/events/entities/event.entity';

const EVENTS: ReadonlyArray<Omit<EventEntity, 'id' | 'tickets' | 'orders'>> = [
  {
    name: 'Sunset Music Festival',
    place: 'Los Angeles',
    startDate: new Date(Date.now() + 86400000),
    ticketCount: 200,
    availableTickets: 200,
    ticketPrice: 79.99,
  },
  {
    name: 'Tech Conference 2025',
    place: 'San Francisco',
    startDate: new Date(Date.now() + 172800000),
    ticketCount: 500,
    availableTickets: 500,
    ticketPrice: 249.0,
  },
  {
    name: 'Art Expo',
    place: 'New York',
    startDate: new Date(Date.now() + 259200000),
    ticketCount: 300,
    availableTickets: 300,
    ticketPrice: 45.0,
  },
];

// Ensure global crypto is available for libraries expecting browser-like global `crypto`
// This must run before importing the Nest `AppModule`.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
if (!(globalThis as any).crypto) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (globalThis as any).crypto = { randomUUID };
}

async function executeSeed(): Promise<void> {
  const { AppModule } = await import('../../../app.module');
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });
  const dataSource = app.get(DataSource);
  const eventRepository = dataSource.getRepository(EventEntity);

  for (const eventData of EVENTS) {
    const existing = await eventRepository.findOne({
      where: { name: eventData.name },
    });
    if (!existing) {
      const event = eventRepository.create(eventData);
      await eventRepository.save(event);
    }
  }

  await app.close();
}

void ConfigModule.forRoot();
void executeSeed()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log('Seeding completed');
  })
  .catch((error: Error) => {
    // eslint-disable-next-line no-console
    console.error('Seeding failed', error);
    process.exit(1);
  });
