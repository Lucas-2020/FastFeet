import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryReceiverRepository } from './repositories/in-memory-receiver-repository';
import { CreateReceiverUseCase } from '@/domain/transport/application/use-cases/receiver-create';
import { makeReceiver } from './factories/make-receiver';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { makeTransporter } from './factories/make-transporter';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';

let inMemoryRepository: InMemoryReceiverRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: CreateReceiverUseCase

describe('Create the receiver', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryReceiverRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new CreateReceiverUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to create a receiver by an ADMIN', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        const receiver = makeReceiver({ adminId: admin.id.toValue() })

        const result = await sut.execute(receiver)

        expect(result.isRight()).toBe(true)
        expect(result.value).toEqual({
            receiver: inMemoryRepository.items[0]
        })

    })

    it('Should not be able to create a receiver by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryTransporterRepository.create(deliveryPerson)

        const receiver = makeReceiver({ adminId: deliveryPerson.id.toValue() })

        const result = await sut.execute(receiver)

        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})