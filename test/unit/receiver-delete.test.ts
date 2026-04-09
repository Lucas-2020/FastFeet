import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryReceiverRepository } from './repositories/in-memory-receiver-repository';
import { makeReceiver } from './factories/make-receiver';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';
import { DeleteReceiverUseCase } from '@/domain/transport/application/use-cases/receiver-delete';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { makeTransporter } from './factories/make-transporter';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';

let inMemoryRepository: InMemoryReceiverRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: DeleteReceiverUseCase

describe('Edit the receiver', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryReceiverRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new DeleteReceiverUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to delete a receiver by an ADMIN', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        const receiver = makeReceiver({ adminId: admin.id.toValue() })

        inMemoryRepository.create(receiver)

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            receiverId: receiver.id.toValue()
        })

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items).toHaveLength(0)

    })

    it('Should not be able to delete a receiver by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryTransporterRepository.create(deliveryPerson)

        const receiver = makeReceiver({ adminId: deliveryPerson.id.toValue() })

        inMemoryRepository.create(receiver)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            receiverId: receiver.id.toValue()
        })

        expect(result.isLeft()).toBe(true)
        expect(inMemoryRepository.items).toHaveLength(1)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})