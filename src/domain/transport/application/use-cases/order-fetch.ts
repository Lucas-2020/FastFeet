import { Injectable } from "@nestjs/common"
import { left, right, type Either } from "../../../../core/either"
import { Order } from "../../enterprise/entities/order"
import { OrderRepository } from "../repositories/order-repository"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error"
import { TransporterRepository } from "../repositories/transporter-repository"

interface UseCaseRequest {
    adminId: string
    page: number
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, {
    order: Order[]
}>

@Injectable()
export class FetchOrderUseCase {
    constructor(
        private repo: OrderRepository,
        private transporterRepo: TransporterRepository

    ) { }

    async execute({ adminId, page }: UseCaseRequest): Promise<UseCaseResponse> {

        /**
         * Check if the person listing this exists and is an administrator.
         */
        const admin = await this.transporterRepo.findById(adminId)

        if (!admin) {
            return left(new ResourceNotFoundError())
        }

        if (!admin.isAdmin()) {
            return left(new NotAllowedError())
        }

        /**
         * List it.
         */
        const order = await this.repo.findMany({ page })

        return right({ order })


    }
}