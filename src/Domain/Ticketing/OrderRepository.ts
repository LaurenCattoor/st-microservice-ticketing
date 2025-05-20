import { Repository } from '@domaincrafters/domain';
import { Order } from '../mod.ts';

export interface OrderRepository extends Repository<Order> {}