import type { UniqueEntityID } from "../../../../core/entities/unique-entity-id";
import type { DomainEvent } from "../../../../core/events/domain-event";
import type { Order } from "../entities/order";

export class OrderReturnedEvent implements DomainEvent {
    public order: Order
    public returnDate: Date
    public ocurredAt: Date

    constructor(order: Order, returnDate: Date) {
        this.order = order
        this.returnDate = returnDate
        this.ocurredAt = new Date()
    }

    getAggregateId(): UniqueEntityID {
        return this.order.id
    }
}