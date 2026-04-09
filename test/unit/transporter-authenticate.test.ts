import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryTransporterRepository } from './repositories/in-memory-transporter-repository';
import { FakeHasher } from './cryptography/fake-hasher';
import { FakeEncrypter } from './cryptography/fake-encryper';
import { AuthenticateTransporterUseCase } from '@/domain/transport/application/use-cases/transporter-authenticate';
import { makeTransporter } from './factories/make-transporter';

let inMemoryRepository: InMemoryTransporterRepository
let fakeHasher: FakeHasher
let fakeEncrypter: FakeEncrypter

let sut: AuthenticateTransporterUseCase

describe('Authenticate transporter', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryTransporterRepository()
        fakeHasher = new FakeHasher()
        fakeEncrypter = new FakeEncrypter()
        sut = new AuthenticateTransporterUseCase(inMemoryRepository, fakeHasher, fakeEncrypter)
    })

    it('Should be able to authenticate a transporter', async () => {

        const transporter = makeTransporter({
            cpf: '111.111.111-11',
            password: await fakeHasher.hash('123456')
        })

        inMemoryRepository.items.push(transporter)

        const result = await sut.execute({
            cpf: '111.111.111-11',
            password: '123456'
        })

        expect(result.isRight()).toBe(true)
        expect(result.value).toEqual({
            accessToken: expect.any(String)
        })

    })

})