import { beforeEach, describe, expect, it, vi } from "vitest";
import { InMemoryOrderRepository } from "./repositories/in-memory-order-repository";
import { InMemoryTransporterRepository } from "./repositories/in-memory-transporter-repository";
import { ReturnOrderUseCase } from "@/domain/transport/application/use-cases/order-return";
import { SubscribeOrderReturned } from "@/domain/notification/application/subscribes/subscribe-order-returned";
import { makeTransporter } from "./factories/make-transporter";
import { makeOrder } from "./factories/make-order";
import { InMemoryNotificationRepository } from "./repositories/in-memory-notification-repository";
import { SendNotificationUseCase } from "@/domain/notification/application/use-cases/notification-send";
import { waitFor } from "test/utils/wait-for";
import { DomainEvents } from "@/core/events/domain-events";

let inMemoryOrderRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let inMemoryReturnOrderUseCase: ReturnOrderUseCase

let inMemoryNotificationRepository: InMemoryNotificationRepository
let sendNotificationUseCase: SendNotificationUseCase

let sendNotificationExecuteSpy: ReturnType<typeof vi.spyOn>

describe('Subscribe order returned', () => {

    beforeEach(() => {
        DomainEvents.clearHandlers()
        DomainEvents.clearMarkedAggregates()

        inMemoryOrderRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        inMemoryReturnOrderUseCase = new ReturnOrderUseCase(
            inMemoryOrderRepository,
            inMemoryTransporterRepository
        )

        inMemoryNotificationRepository = new InMemoryNotificationRepository()
        sendNotificationUseCase = new SendNotificationUseCase(inMemoryNotificationRepository)

        sendNotificationExecuteSpy = vi.spyOn(sendNotificationUseCase, 'execute')

        new SubscribeOrderReturned(sendNotificationUseCase)
    })

    it('should be able send a notification when an order is returned', async () => {
        const transporter = makeTransporter()

        await inMemoryTransporterRepository.create(transporter)

        const order = makeOrder({
            transporterId: transporter.id,
            deliveryDate: new Date()
        })

        await inMemoryOrderRepository.create(order)

        await inMemoryReturnOrderUseCase.execute({
            orderId: order.id.toValue(),
            transporterId: transporter.id.toValue()
        })

        await waitFor(() => {
            expect(sendNotificationExecuteSpy).toHaveBeenCalled()
        })
    })
})