import { Either, left, right } from "@/core/either"
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { Injectable } from "@nestjs/common"
import { TransporterRepository } from "../repositories/transporter-repository"

interface UseCaseRequest {
    adminId: string
    transporterId: string
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, null>

@Injectable()
export class DeleteTransporterUseCase {
    constructor(private repo: TransporterRepository) { }

    async execute({ adminId, transporterId }: UseCaseRequest): Promise<UseCaseResponse> {

        /**
         * Check if the person deleting this exists and is an administrator.
         */
        const admin = await this.repo.findById(adminId)

        if (!admin) {
            return left(new ResourceNotFoundError())
        }

        if (!admin.isAdmin()) {
            return left(new NotAllowedError())
        }

        /**
         * Delete it
         */
        const transporter = await this.repo.findById(transporterId)

        if (!transporter) {
            return left(new ResourceNotFoundError())
        }

        await this.repo.delete(transporter);

        return right(null)


    }
}