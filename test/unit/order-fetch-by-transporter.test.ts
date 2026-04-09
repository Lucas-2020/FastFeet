import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { InMemoryOrderRepository } from './repositories/in-memory-order-repository';
import { makeOrder } from './factories/make-order';
import { makeTransporter } from './factories/make-transporter';
import { FetchOrderByTransporterUseCase } from '@/domain/transport/application/use-cases/order-fetch-by-transporter';
import { UniqueEntityID } from '@/core/entities/unique-entity-id';

let inMemoryRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: FetchOrderByTransporterUseCase

describe('Fetch orders by delivery person', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new FetchOrderByTransporterUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to fetch orders of a DELIVERY PERSON', async () => {

        const transporter = makeTransporter()

        inMemoryTransporterRepository.create(transporter)

        inMemoryRepository.create(makeOrder({
            product: 'Samsung'
        }))
        inMemoryRepository.create(makeOrder({
            transporterId: new UniqueEntityID(transporter.id.toValue()),
            product: 'Apple'
        }))
        inMemoryRepository.create(makeOrder({
            transporterId: new UniqueEntityID(transporter.id.toValue()),
            product: 'Del'
        }))

        const result = await sut.execute({
            transporterId: transporter.id.toValue(),
            page: 1
        })

        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(result.value?.order).toEqual([
                expect.objectContaining({ product: 'Apple' }),
                expect.objectContaining({ product: 'Del' })
            ])
        }

    })

})