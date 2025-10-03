import { randomUUID } from 'crypto';
import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';

// Ensure global crypto is available for libraries expecting browser-like global `crypto`
// This must run before importing the Nest `AppModule`.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
if (!(globalThis as any).crypto) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (globalThis as any).crypto = { randomUUID };
}

async function runMigrations(): Promise<void> {
  const { AppModule } = await import('../../app.module');
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });
  const dataSource = app.get(DataSource);
  await dataSource.runMigrations();
  await app.close();
}

void runMigrations()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log('Migrations executed successfully');
    process.exit(0);
  })
  .catch((error: Error) => {
    // eslint-disable-next-line no-console
    console.error('Migration execution failed', error);
    process.exit(1);
  });
