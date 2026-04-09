import { Injectable } from "@nestjs/common"
import { left, right, type Either } from "../../../../core/either"
import { Order } from "../../enterprise/entities/order"
import { OrderRepository } from "../repositories/order-repository"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { TransporterRepository } from "../repositories/transporter-repository"

interface UseCaseRequest {
    transporterId: string
    page: number
}

type UseCaseResponse = Either<ResourceNotFoundError, {
    order: Order[]
}>

@Injectable()
export class FetchOrderByTransporterUseCase {
    constructor(
        private repo: OrderRepository,
        private transporterRepo: TransporterRepository

    ) { }

    async execute({ transporterId, page }: UseCaseRequest): Promise<UseCaseResponse> {

        const transporter = await this.transporterRepo.findById(transporterId)

        if (!transporter) {
            return left(new ResourceNotFoundError())
        }

        const order = await this.repo.findManyByTransporter(transporterId, { page })

        return right({ order })


    }
}