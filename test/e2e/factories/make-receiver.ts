import { Receiver, ReceiverProps } from '@/domain/transport/enterprise/entities/receiver'
import { PrismaReceiverMapper } from '@/infra/database/prisma/mappers/prisma-receiver-mapper'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { makeReceiver } from 'test/unit/factories/make-receiver'

/**
 * Factory for E2E testing
 */
@Injectable()
export class ReceiverFactory {
    constructor(private prisma: PrismaService) { }

    async makePrismaReceiver(data: Partial<ReceiverProps> = {}): Promise<Receiver> {
        const receiver = makeReceiver(data)

        await this.prisma.receiver.create({
            data: PrismaReceiverMapper.toPrisma(receiver)
        })

        return receiver
    }
}