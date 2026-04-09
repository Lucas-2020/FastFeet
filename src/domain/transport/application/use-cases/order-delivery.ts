import { Injectable } from "@nestjs/common"
import { left, right, type Either } from "../../../../core/either"
import { Order } from "../../enterprise/entities/order"
import { OrderRepository } from "../repositories/order-repository"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { TransporterRepository } from "../repositories/transporter-repository"
import { OrderAttachment } from "../../enterprise/entities/order-attachment"
import { OrderAttachmentList } from "../../enterprise/entities/order-attachment-list"
import { UniqueEntityID } from "@/core/entities/unique-entity-id"

interface UseCaseRequest {
    orderId: string
    transporterId: string
    attachmentsId: string[]
}

type UseCaseResponse = Either<ResourceNotFoundError | string, {
    order: Order
}>

@Injectable()
export class DeliveryOrderUseCase {
    constructor(
        private repo: OrderRepository,
        private transporterRepo: TransporterRepository

    ) { }

    async execute({ orderId, transporterId, attachmentsId }: UseCaseRequest): Promise<UseCaseResponse> {

        const transporter = await this.transporterRepo.findById(transporterId)

        if (!transporter) {
            return left(new ResourceNotFoundError())
        }

        const order = await this.repo.findByTransporter(orderId, transporterId)

        if (!order) {
            return left(new ResourceNotFoundError())
        }

        if (order.withdrawalDate === null || order.withdrawalDate === undefined) {
            return left('The order must have been delivered for return.')
        }

        order.deliveryDate = new Date()

        const oderAttachment = attachmentsId.map(attachmentId => {
            return OrderAttachment.create({
                attachmentId: new UniqueEntityID(attachmentId),
                orderId: order.id
            })
        })

        order.attachments = new OrderAttachmentList(oderAttachment)

        await this.repo.save(order)

        return right({ order })


    }
}