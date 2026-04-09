import { Either, left, right } from "@/core/either";
import { TransporterRepository } from "../repositories/transporter-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import { Transporter } from "../../enterprise/entities/transporter";
import { Injectable } from "@nestjs/common";

interface UseCaseRequest {
    adminId: string
    transporterId: string
    name: string
    cpf: string
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, {
    transporter: Transporter
}>

@Injectable()
export class EditTransporterUseCase {
    constructor(private repo: TransporterRepository) { }

    async execute({ adminId, transporterId, name, cpf }: UseCaseRequest): Promise<UseCaseResponse> {

        /**
         * Check if the person editing this exists and is an administrator.
         */
        const admin = await this.repo.findById(adminId)

        if (!admin) {
            return left(new ResourceNotFoundError())
        }

        if (!admin.isAdmin()) {
            return left(new NotAllowedError())
        }

        /**
         * Edit it.
         */
        const transporter = await this.repo.findById(transporterId)

        if (!transporter) {
            return left(new ResourceNotFoundError())
        }

        transporter.name = name
        transporter.cpf = cpf

        await this.repo.save(transporter);

        return right({ transporter })

    }
}