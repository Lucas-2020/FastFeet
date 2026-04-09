import { beforeEach, describe, expect, it } from 'vitest';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { InMemoryOrderRepository } from './repositories/in-memory-order-repository';
import { FetchOrderUseCase } from '@/domain/transport/application/use-cases/order-fetch';
import { makeOrder } from './factories/make-order';
import { makeTransporter } from './factories/make-transporter';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';

let inMemoryRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: FetchOrderUseCase

describe('Fetch orders', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new FetchOrderUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to fetch orders', async () => {

        const admin = makeTransporter({
            name: 'John',
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        inMemoryRepository.create(makeOrder({
            product: 'Samsung'
        }))
        inMemoryRepository.create(makeOrder({
            product: 'Apple'
        }))
        inMemoryRepository.create(makeOrder({
            product: 'Del'
        }))

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            page: 1
        })

        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(result.value?.order).toEqual([
                expect.objectContaining({ product: 'Apple' }),
                expect.objectContaining({ product: 'Del' }),
                expect.objectContaining({ product: 'Samsung' })
            ])
        }

    })

    it('Should be able to fetch paginated orders', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        for (let i = 1; i <= 15; i++) {
            inMemoryRepository.create(makeOrder())
        }

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            page: 2
        })

        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(result.value.order).toHaveLength(5)
        }

    })

    it('Should not be able to fetch orders by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryTransporterRepository.create(deliveryPerson)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            page: 1
        })

        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})