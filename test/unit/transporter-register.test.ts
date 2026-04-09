import { beforeEach, describe, expect, it } from 'vitest';
import { FakeHasher } from './cryptography/fake-hasher';
import { RegisterTransporterUseCase } from '@/domain/transport/application/use-cases/transporter-register';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter';

let inMemoryRepository: InMemoryTransporterRepository
let fakeHasher: FakeHasher
let sut: RegisterTransporterUseCase

describe('Register the transporter (user)', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryTransporterRepository()
        fakeHasher = new FakeHasher()
        sut = new RegisterTransporterUseCase(inMemoryRepository, fakeHasher)
    })

    it('Should be able to register a new ADMIN', async () => {

        const result = await sut.execute({
            name: 'John Doe',
            cpf: '000.000.000-00',
            password: '123456',
            role: TransporterRole.ADMIN
        })

        expect(result.isRight()).toBe(true)
        expect(result.value).toEqual({
            transporter: inMemoryRepository.items[0]
        })

    })

    it('Should be able to register a new DELIVERY PERSON', async () => {

        const result = await sut.execute({
            name: 'John Delivery',
            cpf: '111.111.111-11',
            password: '654321',
            role: TransporterRole.DELIVERYPERSON
        })

        expect(result.isRight()).toBe(true)
        expect(result.value).toEqual({
            transporter: inMemoryRepository.items[0]
        })

    })

    it('Should hash transporter password upon registration', async () => {

        const result = await sut.execute({
            name: 'John Doe',
            cpf: '000.000.000-00',
            password: '123456',
            role: TransporterRole.ADMIN
        })

        const hashedPassword = await fakeHasher.hash('123456')

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items[0].password).toEqual(hashedPassword)

    })

})