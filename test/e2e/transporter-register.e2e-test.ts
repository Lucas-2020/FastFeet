import { DomainEvents } from '@/core/events/domain-events'
import { AppModule } from '@/infra/app.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { INestApplication } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import request from 'supertest'

describe('Register Transporter (E2E)', () => {
    let app: INestApplication
    let prisma: PrismaService

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            imports: [AppModule],
        }).compile()

        app = moduleRef.createNestApplication()
        prisma = moduleRef.get(PrismaService)

        DomainEvents.shouldRun = false
        await app.init()
    })

    test('[POST] /transporter', async () => {
        const response = await request(app.getHttpServer()).post('/transporter').send({
            name: 'John Doe',
            cpf: '000.000.000-00',
            password: '123456',
            admin: true
        })

        expect(response.statusCode).toBe(201)

        const userOnDatabase = await prisma.user.findUnique({
            where: {
                cpf: '000.000.000-00',
            },
        })

        expect(userOnDatabase).toBeTruthy()
    })
})