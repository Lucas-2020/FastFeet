import { DatabaseModule } from '@/infra/database/prisma/database.module'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { DomainEvents } from '@/core/events/domain-events'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { AppModule } from '@/infra/app.module'
import { ReceiverFactory } from './factories/make-receiver'
import { TransporterFactory } from './factories/make-transporter'
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter'
import { OrderFactory } from './factories/make-order'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'

describe('Delete Order (E2E)', () => {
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

    test('[DELETE] /order/:id', async () => {
        const user = await transporterfactory.makePrismaTransporter({
            role: TransporterRole.ADMIN
        })

        const transporter = await transporterfactory.makePrismaTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        const receiver = await receiverfactory.makePrismaReceiver({
            adminId: user.id.toValue()
        })

        const order = await orderfactory.makePrismaOrder({
            transporterId: new UniqueEntityID(transporter.id.toValue()),
            receiverId: receiver.id
        })

        const orderId = order.id.toValue()

        const accessToken = jwt.sign({ sub: user.id.toValue() })

        const response = await request(app.getHttpServer())
            .delete(`/order/${orderId}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .send()

        expect(response.statusCode).toBe(204)

        const orderOnDatabase = await prisma.order.findUnique({
            where: {
                id: orderId
            }
        })

        expect(orderOnDatabase).toBeNull()
    })
})