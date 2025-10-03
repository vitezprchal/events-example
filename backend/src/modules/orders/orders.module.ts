import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PurchaseVerificationService } from './services/purchase-verification.service';

@Module({
  imports: [
    HttpModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const baseURL = configService.get<string>('PURCHASE_VERIFICATION_URL');
        if (!baseURL) {
          return {};
        }
        return {
          baseURL,
          timeout: 5000,
        };
      },
    }),
  ],
  providers: [PurchaseVerificationService],
  exports: [PurchaseVerificationService],
})
export class OrdersModule {}
