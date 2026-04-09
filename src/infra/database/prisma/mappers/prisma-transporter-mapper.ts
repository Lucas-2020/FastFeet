import { UniqueEntityID } from "@/core/entities/unique-entity-id";
import { Transporter, TransporterRole } from "@/domain/transport/enterprise/entities/transporter";

import { User as PrismaTransporter, Prisma, UserRole } from "@prisma/client";

export class PrismaTransporterMapper {
    static toDomain(raw: PrismaTransporter): Transporter {
        return Transporter.create({
            name: raw.name,
            cpf: raw.cpf,
            password: raw.password,
            role: raw.role === UserRole.ADMIN
                ? TransporterRole.ADMIN
                : TransporterRole.DELIVERYPERSON,
        }, new UniqueEntityID(raw.id))
    }

    static toPrisma(transporter: Transporter): Prisma.UserUncheckedCreateInput {
        return {
            id: transporter.id.toValue(),
            name: transporter.name,
            cpf: transporter.cpf,
            password: transporter.password,
            role: transporter.role === TransporterRole.ADMIN
                ? UserRole.ADMIN
                : UserRole.DELIVERYPERSON,
        }
    }
}