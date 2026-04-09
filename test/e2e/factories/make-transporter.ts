import { Transporter, TransporterProps } from '@/domain/transport/enterprise/entities/transporter'
import { PrismaTransporterMapper } from '@/infra/database/prisma/mappers/prisma-transporter-mapper'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { makeTransporter } from 'test/unit/factories/make-transporter'

/**
 * Factory for E2E testing
 */
@Injectable()
export class TransporterFactory {
    constructor(private prisma: PrismaService) { }

    async makePrismaTransporter(data: Partial<TransporterProps> = {}): Promise<Transporter> {
        const transporter = makeTransporter(data)

        await this.prisma.user.create({
            data: PrismaTransporterMapper.toPrisma(transporter)
        })

        return transporter
    }
}