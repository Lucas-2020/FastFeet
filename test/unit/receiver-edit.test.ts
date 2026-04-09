import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryReceiverRepository } from './repositories/in-memory-receiver-repository';
import { EditReceiverUseCase } from '@/domain/transport/application/use-cases/receiver-edit';
import { makeReceiver } from './factories/make-receiver';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';
import { makeTransporter } from './factories/make-transporter';

let inMemoryRepository: InMemoryReceiverRepository
let inMemoryTransporterRepository: InMemoryTransporterRepository
let sut: EditReceiverUseCase

describe('Edit the receiver', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryReceiverRepository()
        inMemoryTransporterRepository = new InMemoryTransporterRepository()
        sut = new EditReceiverUseCase(inMemoryRepository, inMemoryTransporterRepository)
    })

    it('Should be able to edit a receiver by an ADMIN', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        inMemoryTransporterRepository.create(admin)

        const receiver = makeReceiver({ adminId: admin.id.toValue() })

        inMemoryRepository.create(receiver)

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            receiverId: receiver.id.toValue(),
            name: 'Edited name',
            phone: 'Edited phone',
            cep: 'Edited cep',
            address: 'Edited address',
            number: 'Edited number',
            neighborhood: 'Edited neighborhood',
            city: 'Edited city',
            state: 'Edited state',
        })

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items[0]).toMatchObject({
            name: 'Edited name',
            phone: 'Edited phone',
            cep: 'Edited cep',
            address: 'Edited address',
            number: 'Edited number',
            neighborhood: 'Edited neighborhood',
            city: 'Edited city',
            state: 'Edited state'
        })

    })

    it('Should not be able to edit a receiver by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryTransporterRepository.create(deliveryPerson)

        const receiver = makeReceiver({ adminId: deliveryPerson.id.toValue() })

        inMemoryRepository.create(receiver)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            receiverId: receiver.id.toValue(),
            name: 'Edited name',
            phone: 'Edited phone',
            cep: 'Edited cep',
            address: 'Edited address',
            number: 'Edited number',
            neighborhood: 'Edited neighborhood',
            city: 'Edited city',
            state: 'Edited state',
        })

        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})