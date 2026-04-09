import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryOrderRepository } from './repositories/in-memory-order-repository';
import { makeOrder } from './factories/make-order';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { makeTransporter } from './factories/make-transporter';
import { WithdrawOrderUseCase } from '@/domain/transport/application/use-cases/order-withdraw';

let inMemoryRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: WithdrawOrderUseCase

describe('Withdraw an order', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new WithdrawOrderUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to withdraw the order', async () => {

        const transporter = makeTransporter()

        inMemoryTransporterRepository.create(transporter)

        const order = makeOrder({ transporterId: transporter.id })

        inMemoryRepository.create(order)

        const result = await sut.execute({
            orderId: order.id.toValue(),
            transporterId: transporter.id.toValue()
        })

        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(inMemoryRepository.items[0].withdrawalDate).toBeInstanceOf(Date)
            expect(inMemoryRepository.items[0].withdrawalDate?.toDateString()).toBe(new Date().toDateString())
        }

    })

})