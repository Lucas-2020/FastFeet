import { EventHandler } from "@/core/events/event-handler";
import { Injectable } from "@nestjs/common";
import { SendNotificationUseCase } from "../use-cases/notification-send";
import { DomainEvents } from "@/core/events/domain-events";
import { OrderReturnedEvent } from "@/domain/transport/enterprise/events/order-returned-event";

@Injectable()
export class SubscribeOrderReturned implements EventHandler {
    constructor(
        private sendNotification: SendNotificationUseCase
    ) {
        this.setupSubscriptions()
    }

    setupSubscriptions(): void {
        DomainEvents.register(
            this.sendOrderReturnedNotification.bind(this),
            OrderReturnedEvent.name
        )
    }

    private async sendOrderReturnedNotification({ order }: OrderReturnedEvent) {
        await this.sendNotification.execute({
            recipientId: order.receiverId.toValue(),
            title: "Your order has been returned.",
            content: `Your product ${order.product} was returned on ${order.returnDate?.toLocaleDateString("pt-BR")}`
        })
    }
}