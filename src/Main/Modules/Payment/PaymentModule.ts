import { ServiceCollection, ServiceProvider } from '@domaincrafters/di';
import { PaymentService } from 'Howestprime.Ticketing/Application/Contracts/mod.ts';
import { OnlinePaymentService } from 'Howestprime.Ticketing/Infrastructure/Payment/mod.ts';

export class PaymentModule {
    static add(serviceCollection: ServiceCollection): void {
        serviceCollection.addScoped<PaymentService>(
            'paymentService',
            (_serviceProvider: ServiceProvider) => {
                return Promise.resolve(new OnlinePaymentService());
            }
        );
    }
}