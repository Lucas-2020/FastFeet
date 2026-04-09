import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { ReceiverRepository } from "@/domain/transport/application/repositories/receiver-repository";
import { PaginationParams } from "@/core/repositorioes/pagination-params";
import { Receiver } from "@/domain/transport/enterprise/entities/receiver";
import { PrismaReceiverMapper } from "../mappers/prisma-receiver-mapper";


@Injectable()
export class PrismaReceiverRepository implements ReceiverRepository {
    constructor(private prisma: PrismaService) { }

    async create(receiver: Receiver): Promise<void> {
        const data = PrismaReceiverMapper.toPrisma(receiver)

        await this.prisma.receiver.create({
            data
        })
    }

    async save(receiver: Receiver): Promise<void> {
        const data = PrismaReceiverMapper.toPrisma(receiver)

        await this.prisma.receiver.update({
            where: {
                id: data.id
            },
            data
        })
    }

    async findById(id: string): Promise<Receiver | null> {
        const receiver = await this.prisma.receiver.findUnique({
            where: {
                id
            }
        })

        if (!receiver) {
            return null
        }

        return PrismaReceiverMapper.toDomain(receiver)
    }

    async findMany({ page }: PaginationParams): Promise<Receiver[]> {
        const receiver = await this.prisma.receiver.findMany({
            orderBy: {
                name: 'asc'
            },
            take: 10,
            skip: (page - 1) * 10
        })

        return receiver.map(PrismaReceiverMapper.toDomain)
    }

    async delete(receiver: Receiver): Promise<void> {
        const data = PrismaReceiverMapper.toPrisma(receiver)

        await this.prisma.receiver.delete({
            where: {
                id: data.id
            }
        })
    }



}