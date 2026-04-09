import { DatabaseModule } from '@/infra/database/prisma/database.module'
import { INestApplication } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import { hash } from 'bcryptjs'
import request from 'supertest'
import { DomainEvents } from '@/core/events/domain-events'
import { TransporterFactory } from './factories/make-transporter'
import { AppModule } from '@/infra/app.module'

describe('Authenticate (E2E)', () => {
    let app: INestApplication
    let transporterfactory: TransporterFactory

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            imports: [AppModule, DatabaseModule],
            providers: [TransporterFactory]
        }).compile()

        app = moduleRef.createNestApplication()

        transporterfactory = moduleRef.get(TransporterFactory)

        DomainEvents.shouldRun = false
        await app.init()
    })

    test('[POST] /authenticate', async () => {
        await transporterfactory.makePrismaTransporter({
            cpf: '111.111.111-11',
            password: await hash('123456', 8)
        })

        const response = await request(app.getHttpServer()).post('/authenticate').send({
            cpf: '111.111.111-11',
            password: '123456',
        })

        expect(response.statusCode).toBe(201)
        expect(response.body).toEqual({
            access_token: expect.any(String),
        })
    })
})