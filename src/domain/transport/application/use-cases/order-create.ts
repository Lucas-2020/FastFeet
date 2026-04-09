import { Injectable } from "@nestjs/common"
import { left, right, type Either } from "../../../../core/either"
import { UniqueEntityID } from "../../../../core/entities/unique-entity-id"
import { Order } from "../../enterprise/entities/order"
import { OrderRepository } from "../repositories/order-repository"
import { TransporterRepository } from "../repositories/transporter-repository"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error"

interface UseCaseRequest {
    adminId: string
    receiverId: UniqueEntityID
    product: string
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, { order: Order }>

@Injectable()
export class CreateOrderUseCase {
    constructor(
        private repo: OrderRepository,
        private transporterRepo: TransporterRepository

    ) { }

    async execute({ adminId, receiverId, product }: UseCaseRequest): Promise<UseCaseResponse> {

        /**
         * Check if the person creating this exists and is an administrator.
         */
        const admin = await this.transporterRepo.findById(adminId)

        if (!admin) {
            return left(new ResourceNotFoundError())
        }

        if (!admin.isAdmin()) {
            return left(new NotAllowedError())
        }

        /**
         * Create it
         */
        const order = Order.create({
            receiverId,
            product
        })

        await this.repo.create(order);

        return right({ order });
    }
}