import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { TransporterRepository } from "@/domain/transport/application/repositories/transporter-repository";
import { PaginationParams } from "@/core/repositorioes/pagination-params";
import { Transporter } from "@/domain/transport/enterprise/entities/transporter";
import { PrismaTransporterMapper } from "../mappers/prisma-transporter-mapper";


@Injectable()
export class PrismaTransporterRepository implements TransporterRepository {
    constructor(private prisma: PrismaService) { }

    async create(transporter: Transporter): Promise<void> {
        const data = PrismaTransporterMapper.toPrisma(transporter)

        await this.prisma.user.create({
            data
        })
    }

    async save(transporter: Transporter): Promise<void> {
        const data = PrismaTransporterMapper.toPrisma(transporter)

        await this.prisma.user.update({
            where: {
                id: data.id
            },
            data
        })
    }

    async findById(id: string): Promise<Transporter | null> {
        const transporter = await this.prisma.user.findUnique({
            where: {
                id
            }
        })

        if (!transporter) {
            return null
        }

        return PrismaTransporterMapper.toDomain(transporter)
    }

    async findByCPF(cpf: string): Promise<Transporter | null> {
        const transporter = await this.prisma.user.findUnique({
            where: {
                cpf
            }
        })

        if (!transporter) {
            return null
        }

        return PrismaTransporterMapper.toDomain(transporter)
    }

    async findMany({ page }: PaginationParams): Promise<Transporter[]> {
        const transporter = await this.prisma.user.findMany({
            orderBy: {
                name: 'asc'
            },
            take: 10,
            skip: (page - 1) * 10
        })

        return transporter.map(PrismaTransporterMapper.toDomain)
    }

    async delete(transporter: Transporter): Promise<void> {
        const data = PrismaTransporterMapper.toPrisma(transporter)

        await this.prisma.user.delete({
            where: {
                id: data.id
            }
        })
    }



}