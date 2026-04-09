import { Injectable } from "@nestjs/common"
import { left, right, type Either } from "../../../../core/either"
import { Transporter } from "../../enterprise/entities/transporter"
import { TransporterRepository } from "../repositories/transporter-repository"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error"

interface UseCaseRequest {
    adminId: string
    page: number
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, {
    transporter: Transporter[]
}>

@Injectable()
export class FetchTransporterUseCase {
    constructor(private repo: TransporterRepository) { }

    async execute({ adminId, page }: UseCaseRequest): Promise<UseCaseResponse> {

        /**
         * Check if the person listing this exists and is an administrator.
         */
        const admin = await this.repo.findById(adminId)

        if (!admin) {
            return left(new ResourceNotFoundError())
        }

        if (!admin.isAdmin()) {
            return left(new NotAllowedError())
        }

        /**
         * List it.
         */
        const transporter = await this.repo.findMany({ page })

        return right({ transporter })


    }
}