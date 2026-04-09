import { DatabaseModule } from '@/infra/database/prisma/database.module'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { DomainEvents } from '@/core/events/domain-events'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { AppModule } from '@/infra/app.module'
import { TransporterFactory } from './factories/make-transporter'
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter'

describe('Delete Transporter (E2E)', () => {
    let app: INestApplication
    let prisma: PrismaService

    let transporterfactory: TransporterFactory

    let jwt: JwtService

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            imports: [AppModule, DatabaseModule],
            providers: [TransporterFactory]
        }).compile()

        app = moduleRef.createNestApplication()

        transporterfactory = moduleRef.get(TransporterFactory)

        prisma = moduleRef.get(PrismaService)
        jwt = moduleRef.get(JwtService)

        DomainEvents.shouldRun = false
        await app.init()
    })

    test('[DELETE] /transporter/:id', async () => {
        const user = await transporterfactory.makePrismaTransporter({
            role: TransporterRole.ADMIN
        })

        const accessToken = jwt.sign({ sub: user.id.toValue() })

        const transporter = await transporterfactory.makePrismaTransporter({
            role: TransporterRole.DELIVERYPERSON
        })

        const transporterId = transporter.id.toValue()

        const response = await request(app.getHttpServer())
            .delete(`/transporter/${transporterId}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .send()

        expect(response.statusCode).toBe(204)

        const transporterOnDatabase = await prisma.user.findUnique({
            where: {
                id: transporterId
            }
        })

        expect(transporterOnDatabase).toBeNull()
    })
})