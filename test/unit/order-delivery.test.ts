import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryOrderRepository } from './repositories/in-memory-order-repository';
import { makeOrder } from './factories/make-order';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { makeTransporter } from './factories/make-transporter';
import { DeliveryOrderUseCase } from '@/domain/transport/application/use-cases/order-delivery';
import { UniqueEntityID } from '@/core/entities/unique-entity-id';

let inMemoryRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: DeliveryOrderUseCase

describe('Delivery an order', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new DeliveryOrderUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to delivery an order', async () => {

        const transporter = makeTransporter()

        inMemoryTransporterRepository.create(transporter)

        const order = makeOrder({
            transporterId: transporter.id,
            withdrawalDate: new Date()
        })

        inMemoryRepository.create(order)

        const result = await sut.execute({
            orderId: order.id.toValue(),
            transporterId: transporter.id.toValue(),
            attachmentsId: ['1', '2']
        })

        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(inMemoryRepository.items[0].deliveryDate).toBeInstanceOf(Date)
            expect(inMemoryRepository.items[0].deliveryDate?.toDateString()).toBe(new Date().toDateString())

            expect(inMemoryRepository.items[0]?.attachments.currentItems).toEqual([
                expect.objectContaining({ attachmentId: new UniqueEntityID('1') }),
                expect.objectContaining({ attachmentId: new UniqueEntityID('2') })
            ])
        }

    })

    it('It shouldn not be possible to delivery an order that has not been delivered.', async () => {

        const transporter = makeTransporter()

        inMemoryTransporterRepository.create(transporter)

        const order = makeOrder({
            transporterId: transporter.id
        })

        inMemoryRepository.create(order)

        const result = await sut.execute({
            orderId: order.id.toValue(),
            transporterId: transporter.id.toValue(),
            attachmentsId: []
        })

        expect(result.isLeft()).toBe(true)

    })

})