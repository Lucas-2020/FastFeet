import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';
import { makeTransporter } from './factories/make-transporter';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';
import { DeleteTransporterUseCase } from '@/domain/transport/application/use-cases/transporter-delete';

let inMemoryRepository: InMemoryTransporterRepository
let sut: DeleteTransporterUseCase

describe('Edit the transporter (user)', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryTransporterRepository()
        sut = new DeleteTransporterUseCase(inMemoryRepository)
    })

    it('Should be able to delete a transporter by an ADMIN', async () => {

        const admin = makeTransporter({
            role: TransporterRole.ADMIN
        })

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryRepository.create(admin)
        inMemoryRepository.create(deliveryPerson)

        const result = await sut.execute({
            adminId: admin.id.toValue(),
            transporterId: deliveryPerson.id.toValue()
        })

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items).toHaveLength(1)

    })

    it('Should not be able to delete a transporter by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryRepository.create(deliveryPerson)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            transporterId: deliveryPerson.id.toValue()
        })

        expect(result.isLeft()).toBe(true)
        expect(inMemoryRepository.items).toHaveLength(1)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})