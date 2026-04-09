import { Either, left, right } from "@/core/either"
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { Injectable } from "@nestjs/common"
import { ReceiverRepository } from "../repositories/receiver-repository"
import { TransporterRepository } from "../repositories/transporter-repository"

interface UseCaseRequest {
    adminId: string
    receiverId: string
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, null>

@Injectable()
export class DeleteReceiverUseCase {
    constructor(
        private repo: ReceiverRepository,
        private transporterRepo: TransporterRepository
    ) { }

    async execute({ adminId, receiverId }: UseCaseRequest): Promise<UseCaseResponse> {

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
        const receiver = await this.repo.findById(receiverId)

        if (!receiver) {
            return left(new ResourceNotFoundError())
        }

        await this.repo.delete(receiver);

        return right(null)


    }
}