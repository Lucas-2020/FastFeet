import type { UniqueEntityID } from "../../../../core/entities/unique-entity-id";
import type { DomainEvent } from "../../../../core/events/domain-event";
import type { Order } from "../entities/order";

export class OrderDeliveredEvent implements DomainEvent {
    public order: Order
    public deliveryDate: Date
    public ocurredAt: Date

    constructor(order: Order, deliveryDate: Date) {
        this.order = order
        this.deliveryDate = deliveryDate
        this.ocurredAt = new Date()
    }

    getAggregateId(): UniqueEntityID {
        return this.order.id
    }
}