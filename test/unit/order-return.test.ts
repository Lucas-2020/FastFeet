import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryOrderRepository } from './repositories/in-memory-order-repository';
import { makeOrder } from './factories/make-order';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { makeTransporter } from './factories/make-transporter';
import { ReturnOrderUseCase } from '@/domain/transport/application/use-cases/order-return';

let inMemoryRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: ReturnOrderUseCase

describe('Return an order', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new ReturnOrderUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to return an order', async () => {

        const transporter = makeTransporter()

        inMemoryTransporterRepository.create(transporter)

        const order = makeOrder({
            transporterId: transporter.id,
            deliveryDate: new Date()
        })

        inMemoryRepository.create(order)

        const result = await sut.execute({
            orderId: order.id.toValue(),
            transporterId: transporter.id.toValue()
        })

        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(inMemoryRepository.items[0].returnDate).toBeInstanceOf(Date)
            expect(inMemoryRepository.items[0].returnDate?.toDateString()).toBe(new Date().toDateString())
        }

    })

    it('It shouldn not be possible to return an order that has not been delivered.', async () => {

        const transporter = makeTransporter()

        inMemoryTransporterRepository.create(transporter)

        const order = makeOrder({
            transporterId: transporter.id
        })

        inMemoryRepository.create(order)

        const result = await sut.execute({
            orderId: order.id.toValue(),
            transporterId: transporter.id.toValue()
        })

        expect(result.isLeft()).toBe(true)

    })

})