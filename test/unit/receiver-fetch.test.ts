import { beforeEach, describe, expect, it } from 'vitest';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { InMemoryReceiverRepository } from './repositories/in-memory-receiver-repository';
import { FetchReceiverUseCase } from '@/domain/transport/application/use-cases/receiver-fetch';
import { makeReceiver } from './factories/make-receiver';
import { makeTransporter } from './factories/make-transporter';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';

let inMemoryRepository: InMemoryReceiverRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: FetchReceiverUseCase

describe('Fetch receivers', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryReceiverRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new FetchReceiverUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to fetch receivers', async () => {

        const admin = makeTransporter({
            name: 'John',
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        inMemoryRepository.create(makeReceiver({
            name: 'Camile',
        }))
        inMemoryRepository.create(makeReceiver({
            name: 'Allan',
        }))
        inMemoryRepository.create(makeReceiver({
            name: 'Bob',
        }))

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            page: 1
        })

        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(result.value?.receiver).toEqual([
                expect.objectContaining({ name: 'Allan' }),
                expect.objectContaining({ name: 'Bob' }),
                expect.objectContaining({ name: 'Camile' })
            ])
        }

    })

    it('Should be able to fetch paginated receivers', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        for (let i = 1; i <= 15; i++) {
            inMemoryRepository.create(makeReceiver())
        }

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            page: 2
        })

        expect(result.isRight()).toBe(true)

        if (result.isRight()) {
            expect(result.value.receiver).toHaveLength(5)
        }

    })

    it('Should not be able to fetch receivers by a DELIVERY PERSON', async () => {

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