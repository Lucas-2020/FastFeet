import { Injectable } from "@nestjs/common"
import { left, right, type Either } from "../../../../core/either"
import { Receiver } from "../../enterprise/entities/receiver"
import { ReceiverRepository } from "../repositories/receiver-repository"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error"
import { TransporterRepository } from "../repositories/transporter-repository"

interface UseCaseRequest {
    adminId: string
    page: number
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, {
    receiver: Receiver[]
}>

@Injectable()
export class FetchReceiverUseCase {
    constructor(
        private repo: ReceiverRepository,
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
        const receiver = await this.repo.findMany({ page })

        return right({ receiver })


    }
}