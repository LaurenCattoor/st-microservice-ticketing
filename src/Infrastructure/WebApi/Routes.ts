import { RouterBuilder } from 'Howestprime.Ticketing/Infrastructure/WebApi/Shared/mod.ts';

import { Router } from '@oak/oak';
import { CreateOrderController } from './mod.ts';


export class Routes {
    static map(routerBuilder: RouterBuilder): Router {
        return routerBuilder
            .mapPost(CreateOrderController.name, '/api/orders' )
            .build();
    }
}
