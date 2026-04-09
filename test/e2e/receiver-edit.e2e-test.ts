import { DatabaseModule } from '@/infra/database/prisma/database.module'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { DomainEvents } from '@/core/events/domain-events'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { AppModule } from '@/infra/app.module'
import { ReceiverFactory } from './factories/make-receiver'
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter'
import { TransporterFactory } from './factories/make-transporter'

describe('Edit Receiver (E2E)', () => {
    let app: INestApplication
    let prisma: PrismaService

    let transporterfactory: TransporterFactory
    let receiverfactory: ReceiverFactory

    let jwt: JwtService

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            imports: [AppModule, DatabaseModule],
            providers: [TransporterFactory, ReceiverFactory]
        }).compile()

        app = moduleRef.createNestApplication()

        transporterfactory = moduleRef.get(TransporterFactory)
        receiverfactory = moduleRef.get(ReceiverFactory)

        prisma = moduleRef.get(PrismaService)
        jwt = moduleRef.get(JwtService)

        DomainEvents.shouldRun = false
        await app.init()
    })

    test('[PUT] /receiver/:id', async () => {
        const user = await transporterfactory.makePrismaTransporter({
            role: TransporterRole.ADMIN
        })

        const accessToken = jwt.sign({ sub: user.id.toValue() })

        const receiver = await receiverfactory.makePrismaReceiver({
            adminId: user.id.toValue()
        })

        const receiverId = receiver.id.toValue()

        const response = await request(app.getHttpServer())
            .put(`/receiver/${receiverId}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
                name: 'Edited Name',
                phone: '(11) 99999-9999',
                cep: '11111-111',
                address: 'Edited address',
                number: '1',
                neighborhood: 'Edited neighborhood',
                city: 'Edited city',
                state: 'AB'
            })

        expect(response.statusCode).toBe(204)

        const receiverOnDatabase = await prisma.receiver.findUnique({
            where: {
                id: receiverId
            }
        })

        expect(receiverOnDatabase).toBeTruthy()
        expect(receiverOnDatabase?.name).toBe('Edited Name')
        expect(receiverOnDatabase?.address).toBe('Edited address')
    })
})