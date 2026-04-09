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

type UseCaseResponse = Either<ResourceNotFoundError, {
    order: Order
}>

@Injectable()
export class WithdrawOrderUseCase {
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

        order.withdrawalDate = new Date()

        await this.repo.save(order)

        return right({ order })


    }
}