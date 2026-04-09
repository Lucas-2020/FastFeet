import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryOrderRepository } from './repositories/in-memory-order-repository';
import { EditOrderUseCase } from '@/domain/transport/application/use-cases/order-edit';
import { makeOrder } from './factories/make-order';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';
import { makeTransporter } from './factories/make-transporter';

let inMemoryRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: EditOrderUseCase

describe('Edit the order', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new EditOrderUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to edit a order by an ADMIN', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        const order = makeOrder()

        inMemoryRepository.create(order)

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            orderId: order.id.toValue(),
            product: 'Edited product'
        })

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items[0]).toMatchObject({
            product: 'Edited product'
        })

    })

    it('Should not be able to edit a order by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryTransporterRepository.create(deliveryPerson)

        const order = makeOrder()

        inMemoryRepository.create(order)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            orderId: order.id.toValue(),
            product: 'Edited product'
        })

        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})