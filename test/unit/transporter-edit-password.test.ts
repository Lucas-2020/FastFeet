import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';
import { makeTransporter } from './factories/make-transporter';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';
import { FakeHasher } from './cryptography/fake-hasher';
import { EditPasswordUseCase } from '@/domain/transport/application/use-cases/transporter-edit-password';

let inMemoryRepository: InMemoryTransporterRepository
let fakeHasher: FakeHasher
let sut: EditPasswordUseCase

describe('Edit password (user)', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryTransporterRepository()
        fakeHasher = new FakeHasher()
        sut = new EditPasswordUseCase(inMemoryRepository, fakeHasher)
    })

    it('Should be able to edit a transporter password by an ADMIN', async () => {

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
            password: '123456'
        })

        const hashedPassword = await fakeHasher.hash('123456')

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items.find((item) => item.id.toValue() === deliveryPerson.id.toValue())).toMatchObject({
            password: hashedPassword
        })

    })

    it('Should not be able to edit a transporter password by a DELIVERY PERSON', async () => {

        const deliveryPerson = makeTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        inMemoryRepository.create(deliveryPerson)

        const result = await sut.execute({
            adminId: deliveryPerson.id.toValue(),
            transporterId: deliveryPerson.id.toValue(),
            password: '123456'
        })

        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})