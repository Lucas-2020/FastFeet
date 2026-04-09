import { DomainEvents } from "@/core/events/domain-events";
import { PaginationParams } from "@/core/repositorioes/pagination-params";
import { OrderRepository } from "@/domain/transport/application/repositories/order-repository";
import { Order } from "@/domain/transport/enterprise/entities/order";

export class InMemoryOrderRepository implements OrderRepository {
    public items: Order[] = []

    async create(order: Order) {
        this.items.push(order)
    }

    async save(order: Order) {
        this.items.findIndex((item) => item.id === order.id)

        DomainEvents.dispatchEventsForAggregate(order.id)
    }

    async findById(id: string): Promise<Order | null> {
        const order = this.items.find((item) => item.id.toValue() === id);

        return order ?? null
    }

    async findMany({ page }: PaginationParams) {
        const order = this.items
            .sort((a, b) => a.product.localeCompare(b.product))
            .slice((page - 1) * 10, page * 10)

        return order
    }

    async findByTransporter(orderId: string, transporterId: string) {
        const order = this.items.find(
            (item) =>
                item.transporterId?.toValue() === transporterId &&
                item.id.toValue() === orderId
        )

        return order ?? null
    }

    async findManyByTransporter(transporterId: string, { page }: PaginationParams) {
        return this.items
            .filter(item => item.transporterId?.toValue() === transporterId)
            .sort((a, b) => a.product.localeCompare(b.product))
            .slice((page - 1) * 10, page * 10)
    }

    async delete(order: Order) {
        const itemIndex = this.items.findIndex((item) => item.id === order.id)

        this.items.splice(itemIndex, 1)
    }

}