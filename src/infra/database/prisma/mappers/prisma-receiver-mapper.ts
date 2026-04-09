import { UniqueEntityID } from "@/core/entities/unique-entity-id";
import { Receiver } from "@/domain/transport/enterprise/entities/receiver";

import { Receiver as PrismaReceiver, Prisma } from "@prisma/client";

export class PrismaReceiverMapper {
    static toDomain(raw: PrismaReceiver): Receiver {
        return Receiver.create({
            adminId: raw.adminId,
            name: raw.name,
            phone: raw.phone,
            cep: raw.cep,
            address: raw.address,
            number: raw.number,
            neighborhood: raw.neighborhood,
            city: raw.city,
            state: raw.state

        }, new UniqueEntityID(raw.id))
    }

    static toPrisma(receiver: Receiver): Prisma.ReceiverUncheckedCreateInput {
        return {
            id: receiver.id.toValue(),
            adminId: receiver.adminId,
            name: receiver.name,
            phone: receiver.phone,
            cep: receiver.cep,
            address: receiver.address,
            number: receiver.number,
            neighborhood: receiver.neighborhood,
            city: receiver.city,
            state: receiver.state
        }
    }
}