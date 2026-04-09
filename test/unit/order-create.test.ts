import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryOrderRepository } from './repositories/in-memory-order-repository';
import { CreateOrderUseCase } from '@/domain/transport/application/use-cases/order-create';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { makeTransporter } from './factories/make-transporter';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';
import { UniqueEntityID } from '@/core/entities/unique-entity-id';

let inMemoryRepository: InMemoryOrderRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: CreateOrderUseCase

describe('Create the order', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryOrderRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new CreateOrderUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to create a order by an ADMIN', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            receiverId: new UniqueEntityID('1'),
            product: 'Grey laptop'
        })

        expect(result.isRight()).toBe(true)
        expect(result.value).toEqual({
            order: inMemoryRepository.items[0]
        })

    })

    it('Should not be able to create a order by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryTransporterRepository.create(deliveryPerson)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            receiverId: new UniqueEntityID('1'),
            product: 'Grey laptop'
        })

        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})