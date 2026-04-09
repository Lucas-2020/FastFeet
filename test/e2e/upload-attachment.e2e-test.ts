import { DatabaseModule } from '@/infra/database/prisma/database.module'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { TransporterFactory } from './factories/make-transporter'
import { DomainEvents } from '@/core/events/domain-events'
import { AppModule } from '@/infra/app.module'
import { TransporterRole } from '@/domain/transport/enterprise/entities/transporter'

describe('Upload attachment (E2E)', () => {
    let app: INestApplication
    let transporterFactory: TransporterFactory
    let jwt: JwtService

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            imports: [AppModule, DatabaseModule],
            providers: [TransporterFactory]
        }).compile()

        app = moduleRef.createNestApplication()

        transporterFactory = moduleRef.get(TransporterFactory)
        jwt = moduleRef.get(JwtService)

        DomainEvents.shouldRun = false
        await app.init()
    })

    test('[POST] /attachment', async () => {
        const user = await transporterFactory.makePrismaTransporter({
            role: TransporterRole.ADMIN
        })

        const accessToken = jwt.sign({ sub: user.id.toValue() })

        const response = await request(app.getHttpServer())
            .post('/attachment')
            .set('Authorization', `Bearer ${accessToken}`)
            .attach('file', './test/e2e/e2e-uploads/sample-upload.jpg')

        expect(response.statusCode).toBe(201)
        expect(response.body).toEqual({
            attachmentId: expect.any(String)
        })
    })
})