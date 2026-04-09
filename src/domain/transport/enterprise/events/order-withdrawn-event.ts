import type { UniqueEntityID } from "../../../../core/entities/unique-entity-id";
import type { DomainEvent } from "../../../../core/events/domain-event";
import type { Order } from "../entities/order";

export class OrderWithdrawnEvent implements DomainEvent {
    public order: Order
    public withdrawDate: Date
    public ocurredAt: Date

    constructor(order: Order, withdrawDate: Date) {
        this.order = order
        this.withdrawDate = withdrawDate
        this.ocurredAt = new Date()
    }

    getAggregateId(): UniqueEntityID {
        return this.order.id
    }
}