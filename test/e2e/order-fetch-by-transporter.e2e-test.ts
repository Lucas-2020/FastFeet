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
import { OrderFactory } from './factories/make-order'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'

describe('Fetch Order By Transporter (E2E)', () => {
    let app: INestApplication
    let prisma: PrismaService

    let transporterfactory: TransporterFactory
    let receiverfactory: ReceiverFactory
    let orderfactory: OrderFactory

    let jwt: JwtService

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            imports: [AppModule, DatabaseModule],
            providers: [TransporterFactory, ReceiverFactory, OrderFactory]
        }).compile()

        app = moduleRef.createNestApplication()

        transporterfactory = moduleRef.get(TransporterFactory)
        receiverfactory = moduleRef.get(ReceiverFactory)
        orderfactory = moduleRef.get(OrderFactory)

        prisma = moduleRef.get(PrismaService)
        jwt = moduleRef.get(JwtService)

        DomainEvents.shouldRun = false
        await app.init()
    })

    test('[GET] /order', async () => {
        const user = await transporterfactory.makePrismaTransporter({
            role: TransporterRole.ADMIN
        })

        const transporter = await transporterfactory.makePrismaTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        const receiver = await receiverfactory.makePrismaReceiver({
            adminId: user.id.toValue()
        })

        const accessToken = jwt.sign({ sub: user.id.toValue() })

        const transporterId = transporter.id.toValue()

        await Promise.all([
            orderfactory.makePrismaOrder({
                transporterId: new UniqueEntityID(transporterId),
                receiverId: receiver.id
            }),
            orderfactory.makePrismaOrder({
                transporterId: new UniqueEntityID(transporterId),
                receiverId: receiver.id
            })
        ])

        const response = await request(app.getHttpServer())
            .get(`/order/${transporterId}`)
            .query({ page: 1 })
            .set('Authorization', `Bearer ${accessToken}`)
            .send()

        expect(response.statusCode).toBe(200)
    })
})