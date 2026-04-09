import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryOrderRepository } from './repositories/in-memory-order-repository';
import { makeOrder } from './factories/make-order';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';
import { DeleteOrderUseCase } from '@/domain/transport/application/use-cases/order-delete';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { makeTransporter } from './factories/make-transporter';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';

let inMemoryRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: DeleteOrderUseCase

describe('Edit the order', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new DeleteOrderUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to delete a order by an ADMIN', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        const order = makeOrder()

        inMemoryRepository.create(order)

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            orderId: order.id.toValue()
        })

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items).toHaveLength(0)

    })

    it('Should not be able to delete a order by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryTransporterRepository.create(deliveryPerson)

        const order = makeOrder()

        inMemoryRepository.create(order)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            orderId: order.id.toValue()
        })

        expect(result.isLeft()).toBe(true)
        expect(inMemoryRepository.items).toHaveLength(1)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})