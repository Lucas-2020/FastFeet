import { beforeEach, describe, expect, it, vi } from "vitest";
import { InMemoryOrderRepository } from "./repositories/in-memory-order-repository";
import { InMemoryTransporterRepository } from "./repositories/in-memory-transporter-repository";
import { DeliveryOrderUseCase } from "@/domain/transport/application/use-cases/order-delivery";
import { SubscribeOrderDelivered } from "@/domain/notification/application/subscribes/subscribe-order-delivered";
import { makeTransporter } from "./factories/make-transporter";
import { makeOrder } from "./factories/make-order";
import { InMemoryNotificationRepository } from "./repositories/in-memory-notification-repository";
import { SendNotificationUseCase } from "@/domain/notification/application/use-cases/notification-send";
import { waitFor } from "test/utils/wait-for";
import { DomainEvents } from "@/core/events/domain-events";

let inMemoryOrderRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let inMemoryDeliveryOrderUseCase: DeliveryOrderUseCase

let inMemoryNotificationRepository: InMemoryNotificationRepository
let sendNotificationUseCase: SendNotificationUseCase

let sendNotificationExecuteSpy: ReturnType<typeof vi.spyOn>

describe('Subscribe order delivered', () => {

    beforeEach(() => {
        DomainEvents.clearHandlers()
        DomainEvents.clearMarkedAggregates()

        inMemoryOrderRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        inMemoryDeliveryOrderUseCase = new DeliveryOrderUseCase(
            inMemoryOrderRepository,
            inMemoryTransporterRepository
        )

        inMemoryNotificationRepository = new InMemoryNotificationRepository()
        sendNotificationUseCase = new SendNotificationUseCase(inMemoryNotificationRepository)

        sendNotificationExecuteSpy = vi.spyOn(sendNotificationUseCase, 'execute')

        new SubscribeOrderDelivered(sendNotificationUseCase)
    })

    it('should be able send a notification when an order is delivered', async () => {
        const transporter = makeTransporter()

        await inMemoryTransporterRepository.create(transporter)

        const order = makeOrder({
            transporterId: transporter.id,
            withdrawalDate: new Date()
        })

        await inMemoryOrderRepository.create(order)

        await inMemoryDeliveryOrderUseCase.execute({
            orderId: order.id.toValue(),
            transporterId: transporter.id.toValue(),
            attachmentsId: []
        })

        await waitFor(() => {
            expect(sendNotificationExecuteSpy).toHaveBeenCalled()
        })
    })
})