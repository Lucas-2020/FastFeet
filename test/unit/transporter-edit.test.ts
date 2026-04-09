import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';
import { EditTransporterUseCase } from '@/domain/transport/application/use-cases/transporter-edit';
import { makeTransporter } from './factories/make-transporter';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';

let inMemoryRepository: InMemoryTransporterRepository
let sut: EditTransporterUseCase

describe('Edit the transporter (user)', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryTransporterRepository()
        sut = new EditTransporterUseCase(inMemoryRepository)
    })

    it('Should be able to edit a transporter by an ADMIN', async () => {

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
            transporterId: deliveryPerson.id.toValue(),
            name: 'Edited name',
            cpf: '000.000.000-00'
        })

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items.find((item) => item.id.toValue() === deliveryPerson.id.toValue())).toMatchObject({
            name: 'Edited name',
            cpf: '000.000.000-00'
        })

    })

    it('Should not be able to edit a transporter by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryRepository.create(deliveryPerson)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            transporterId: deliveryPerson.id.toValue(),
            name: 'Edited name',
            cpf: '000.000.000-00'
        })

        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})