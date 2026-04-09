import { UniqueEntityID } from "@/core/entities/unique-entity-id";
import { Order } from "@/domain/transport/enterprise/entities/order";

import { Order as PrismaOrder, Prisma } from "@prisma/client";

export class PrismaOrderMapper {
    static toDomain(raw: PrismaOrder): Order {
        return Order.create({
            transporterId: raw.transporterId ? new UniqueEntityID(raw.transporterId) : null,
            receiverId: new UniqueEntityID(raw.receiverId),
            product: raw.product,
            postingDate: raw.postingDate,
            withdrawalDate: raw.withdrawalDate,
            deliveryDate: raw.deliveryDate,
            returnDate: raw.returnDate,
            createdAt: raw.createdAt,
            updatedAt: raw.updatedAt
        }, new UniqueEntityID(raw.id))
    }

    static toPrisma(order: Order): Prisma.OrderUncheckedCreateInput {
        return {
            id: order.id.toValue(),
            transporterId: order.transporterId ? order.transporterId.toValue() : null,
            receiverId: order.receiverId.toValue(),
            product: order.product,
            postingDate: order.postingDate,
            withdrawalDate: order.withdrawalDate,
            deliveryDate: order.deliveryDate,
            returnDate: order.returnDate,
            createdAt: order.createdAt,
            updatedAt: order.updatedAt
        }
    }
}