import { Injectable } from "@nestjs/common"
import { left, right, type Either } from "../../../../core/either"
import { Order } from "../../enterprise/entities/order"
import { OrderRepository } from "../repositories/order-repository"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { TransporterRepository } from "../repositories/transporter-repository"

interface UseCaseRequest {
    orderId: string
    transporterId: string
}

type UseCaseResponse = Either<ResourceNotFoundError | string, {
    order: Order
}>

@Injectable()
export class ReturnOrderUseCase {
    constructor(
        private repo: OrderRepository,
        private transporterRepo: TransporterRepository

    ) { }

    async execute({ orderId, transporterId }: UseCaseRequest): Promise<UseCaseResponse> {

        const transporter = await this.transporterRepo.findById(transporterId)

        if (!transporter) {
            return left(new ResourceNotFoundError())
        }

        const order = await this.repo.findByTransporter(orderId, transporterId)

        if (!order) {
            return left(new ResourceNotFoundError())
        }

        if (order.deliveryDate === null || order.deliveryDate === undefined) {
            return left('The order must have been delivered for return.')
        }

        order.returnDate = new Date()

        await this.repo.save(order)

        return right({ order })


    }
}