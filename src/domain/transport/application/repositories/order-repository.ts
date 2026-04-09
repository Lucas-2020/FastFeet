import { PaginationParams } from "@/core/repositorioes/pagination-params";
import { Order } from "@/domain/transport/enterprise/entities/order";

export abstract class OrderRepository {
    abstract create(order: Order): Promise<void>
    abstract save(order: Order): Promise<void>
    abstract findById(id: string): Promise<Order | null>
    abstract findMany(params: PaginationParams): Promise<Order[]>
    abstract findByTransporter(orderId: string, transporterId: string): Promise<Order | null>
    abstract findManyByTransporter(transporterId: string, params: PaginationParams): Promise<Order[]>
    abstract delete(order: Order): Promise<void>
}