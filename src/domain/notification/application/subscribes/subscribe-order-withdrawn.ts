import { EventHandler } from "@/core/events/event-handler";
import { Injectable } from "@nestjs/common";
import { SendNotificationUseCase } from "../use-cases/notification-send";
import { DomainEvents } from "@/core/events/domain-events";
import { OrderWithdrawnEvent } from "@/domain/transport/enterprise/events/order-withdrawn-event";

@Injectable()
export class SubscribeOrderWithdrawn implements EventHandler {
    constructor(
        private sendNotification: SendNotificationUseCase
    ) {
        this.setupSubscriptions()
    }

    setupSubscriptions(): void {
        DomainEvents.register(
            this.sendOrderWithdrawnNotification.bind(this),
            OrderWithdrawnEvent.name
        )
    }

    private async sendOrderWithdrawnNotification({ order }: OrderWithdrawnEvent) {
        await this.sendNotification.execute({
            recipientId: order.receiverId.toValue(),
            title: "Your order has been withdrawn.",
            content: `Your product ${order.product} was withdrawn on ${order.withdrawalDate?.toLocaleDateString("pt-BR")}`
        })
    }
}