import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { FetchTransporterUseCase } from '@/domain/transport/application/use-cases/transporter-fetch';
import { makeTransporter } from './factories/make-transporter';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';

let inMemoryRepository: InMemoryTransporterRepository
let sut: FetchTransporterUseCase

describe('Fetch transporters', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryTransporterRepository()
        sut = new FetchTransporterUseCase(inMemoryRepository)
    })

    it('Should be able to fetch transporters', async () => {

        const admin = makeTransporter({
            name: 'John',
            role: TransporterRole.ADMIN
        })

        inMemoryRepository.create(admin)

        inMemoryRepository.create(makeTransporter({
            name: 'Camile',
            role: TransporterRole.DELIVERYPERSON
        }))
        inMemoryRepository.create(makeTransporter({
            name: 'Allan',
            role: TransporterRole.DELIVERYPERSON
        }))
        inMemoryRepository.create(makeTransporter({
            name: 'Bob',
            role: TransporterRole.DELIVERYPERSON
        }))

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            page: 1
        })


        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(result.value?.transporter).toEqual([
                expect.objectContaining({ name: 'Allan' }),
                expect.objectContaining({ name: 'Bob' }),
                expect.objectContaining({ name: 'Camile' }),
                expect.objectContaining({ name: 'John' })
            ])
        }

    })

    it('Should be able to fetch paginated transporters', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        inMemoryRepository.create(admin)

        for (let i = 1; i <= 14; i++) {
            inMemoryRepository.create(makeTransporter())
        }

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            page: 2
        })

        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(result.value.transporter).toHaveLength(5)
        }

    })

    it('Should not be able to fetch transporters by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            name: 'John',
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryRepository.create(deliveryPerson)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            page: 1
        })

        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})