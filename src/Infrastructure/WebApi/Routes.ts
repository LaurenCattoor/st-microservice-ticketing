import { RouterBuilder } from 'Howestprime.Ticketing/Infrastructure/WebApi/Shared/mod.ts';

import { Router } from '@oak/oak';
import { CreateOrderController, GetOrderByIdController, PayOrderController, ReleaseTicketsController } from 'Howestprime.Ticketing/Infrastructure/WebApi/mod.ts';





export class Routes {
    static map(routerBuilder: RouterBuilder): Router {
        return routerBuilder
            .mapPost(CreateOrderController.name, '/api/orders' )
            .mapGet(GetOrderByIdController.name, '/api/orders/:orderId')
            .mapPost(PayOrderController.name, '/api/orders/:orderId/payments')
            .mapGet(ReleaseTicketsController.name, '/api/orders/releasetickets/:orderId')
            
            .build();
    }
}
