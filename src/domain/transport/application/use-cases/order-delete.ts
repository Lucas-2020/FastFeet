import { Either, left, right } from "@/core/either"
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { Injectable } from "@nestjs/common"
import { OrderRepository } from "../repositories/order-repository"
import { TransporterRepository } from "../repositories/transporter-repository"

interface UseCaseRequest {
    adminId: string
    orderId: string
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, null>

@Injectable()
export class DeleteOrderUseCase {
    constructor(
        private repo: OrderRepository,
        private transporterRepo: TransporterRepository
    ) { }

    async execute({ adminId, orderId }: UseCaseRequest): Promise<UseCaseResponse> {

        /**
         * Check if the person deleting this exists and is an administrator.
         */
        const admin = await this.transporterRepo.findById(adminId)

        if (!admin) {
            return left(new ResourceNotFoundError())
        }

        if (!admin.isAdmin()) {
            return left(new NotAllowedError())
        }

        /**
         * Delete it
         */
        const order = await this.repo.findById(orderId)

        if (!order) {
            return left(new ResourceNotFoundError())
        }

        await this.repo.delete(order);

        return right(null)

    }
}