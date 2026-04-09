import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { OrderRepository } from "@/domain/transport/application/repositories/order-repository";
import { PaginationParams } from "@/core/repositorioes/pagination-params";
import { Order } from "@/domain/transport/enterprise/entities/order";
import { PrismaOrderMapper } from "../mappers/prisma-order-mapper";
import { DomainEvents } from "@/core/events/domain-events";


@Injectable()
export class PrismaOrderRepository implements OrderRepository {
    constructor(private prisma: PrismaService) { }

    async create(order: Order): Promise<void> {
        const data = PrismaOrderMapper.toPrisma(order)

        await this.prisma.order.create({
            data
        })
    }

    async save(order: Order): Promise<void> {
        const data = PrismaOrderMapper.toPrisma(order)

        await this.prisma.order.update({
            where: {
                id: data.id
            },
            data
        })

        DomainEvents.dispatchEventsForAggregate(order.id)
    }

    async findById(id: string): Promise<Order | null> {
        const order = await this.prisma.order.findUnique({
            where: {
                id
            }
        })

        if (!order) {
            return null
        }

        return PrismaOrderMapper.toDomain(order)
    }

    async findMany({ page }: PaginationParams): Promise<Order[]> {
        const order = await this.prisma.order.findMany({
            orderBy: {
                product: 'asc'
            },
            take: 10,
            skip: (page - 1) * 10
        })

        return order.map(PrismaOrderMapper.toDomain)
    }

    async findByTransporter(orderId: string, transporterId: string): Promise<Order | null> {
        const order = await this.prisma.order.findUnique({
            where: {
                id: orderId,
                transporterId: transporterId
            }
        })

        if (!order) {
            return null
        }

        return PrismaOrderMapper.toDomain(order)
    }

    async findManyByTransporter(transporterId: string, { page }: PaginationParams): Promise<Order[]> {
        const order = await this.prisma.order.findMany({
            where: {
                transporterId: transporterId
            },
            orderBy: {
                product: 'asc'
            },
            take: 10,
            skip: (page - 1) * 10
        })

        return order.map(PrismaOrderMapper.toDomain)
    }

    async delete(order: Order): Promise<void> {
        const data = PrismaOrderMapper.toPrisma(order)

        await this.prisma.order.delete({
            where: {
                id: data.id
            }
        })
    }

}