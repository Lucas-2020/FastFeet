import { Order } from "@/domain/transport/enterprise/entities/order";

export class OrderPresenter {
    static toHTTP(order: Order) {
        return {
            transporterId: order.transporterId,
            receiverId: order.receiverId,
            product: order.product,
            postingDate: order.postingDate,
            withdrawalDate: order.withdrawalDate,
            deliveryDate: order.deliveryDate,
            returnDate: order.returnDate,
            createdAt: order.createdAt,
            updatedAt: order.updatedAt,
            attachments: order.attachments,
        }
    }
}