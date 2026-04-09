import { EventHandler } from "@/core/events/event-handler";
import { Injectable } from "@nestjs/common";
import { SendNotificationUseCase } from "../use-cases/notification-send";
import { DomainEvents } from "@/core/events/domain-events";
import { OrderDeliveredEvent } from "@/domain/transport/enterprise/events/order-delivered-event";

@Injectable()
export class SubscribeOrderDelivered implements EventHandler {
    constructor(
        private sendNotification: SendNotificationUseCase
    ) {
        this.setupSubscriptions()
    }

    setupSubscriptions(): void {
        DomainEvents.register(
            this.sendOrderDeliveredNotification.bind(this),
            OrderDeliveredEvent.name
        )
    }

    private async sendOrderDeliveredNotification({ order }: OrderDeliveredEvent) {
        await this.sendNotification.execute({
            recipientId: order.receiverId.toValue(),
            title: "Your order has been delivered.",
            content: `Your product ${order.product} was delivered on ${order.deliveryDate?.toLocaleDateString("pt-BR")}`
        })
    }
}