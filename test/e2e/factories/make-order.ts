import { Order, OrderProps } from '@/domain/transport/enterprise/entities/order'
import { PrismaOrderMapper } from '@/infra/database/prisma/mappers/prisma-order-mapper'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { makeOrder } from 'test/unit/factories/make-order'

/**
 * Factory for E2E testing
 */
@Injectable()
export class OrderFactory {
    constructor(private prisma: PrismaService) { }

    async makePrismaOrder(data: Partial<OrderProps> = {}): Promise<Order> {
        const order = makeOrder(data)

        await this.prisma.order.create({
            data: PrismaOrderMapper.toPrisma(order)
        })

        return order
    }
}