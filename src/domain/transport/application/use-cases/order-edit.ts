import { Either, left, right } from "@/core/either";
import { OrderRepository } from "../repositories/order-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import { Order } from "../../enterprise/entities/order";
import { TransporterRepository } from "../repositories/transporter-repository";
import { Injectable } from "@nestjs/common";

interface UseCaseRequest {
    adminId: string
    orderId: string
    product: string
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, {
    order: Order
}>

@Injectable()
export class EditOrderUseCase {
    constructor(
        private repo: OrderRepository,
        private transporterRepo: TransporterRepository
    ) { }

    async execute({ adminId, orderId, product }: UseCaseRequest): Promise<UseCaseResponse> {

        /**
         * Check if the person editing this exists and is an administrator.
         */
        const admin = await this.transporterRepo.findById(adminId)

        if (!admin) {
            return left(new ResourceNotFoundError())
        }

        if (!admin.isAdmin()) {
            return left(new NotAllowedError())
        }


        /**
         * Edit it.
         */
        const order = await this.repo.findById(orderId)

        if (!order) {
            return left(new ResourceNotFoundError())
        }

        order.product = product

        await this.repo.save(order);

        return right({ order })

    }
}