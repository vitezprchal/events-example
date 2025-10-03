import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';

const MOCK_DELAY = 200;

export interface PurchaseVerificationResponse {
  readonly verified: boolean;
}

@Injectable()
export class PurchaseVerificationService {
  private readonly logger = new Logger(PurchaseVerificationService.name);
  public constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {}

  public async verifyPurchase(
    eventId: string,
    quantity: number,
  ): Promise<PurchaseVerificationResponse> {
    const verificationUrl = this.configService.get<string>(
      'PURCHASE_VERIFICATION_URL',
    );
    if (!verificationUrl) {
      await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));
      return { verified: true };
    }

    try {
      const observable = this.httpService.post<PurchaseVerificationResponse>(
        '/verify',
        {
          eventId,
          quantity,
        },
      );
      const response = await lastValueFrom(observable);
      return response.data;
    } catch (error) {
      this.logger.error('Purchase verification failed', error as Error);
      throw error;
    }
  }
}
