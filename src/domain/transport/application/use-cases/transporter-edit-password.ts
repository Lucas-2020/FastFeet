import { Either, left, right } from "@/core/either";
import { TransporterRepository } from "../repositories/transporter-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import { Transporter } from "../../enterprise/entities/transporter";
import { HashGenerator } from "../cryptography/hash-generator";
import { Injectable } from "@nestjs/common";

interface UseCaseRequest {
    adminId: string
    transporterId: string
    password: string
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, {
    transporter: Transporter
}>

@Injectable()
export class EditPasswordUseCase {
    constructor(
        private repo: TransporterRepository,
        private hashGenerator: HashGenerator
    ) { }

    async execute({ adminId, transporterId, password }: UseCaseRequest): Promise<UseCaseResponse> {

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
         * Edit password.
         */
        const transporter = await this.repo.findById(transporterId)

        if (!transporter) {
            return left(new ResourceNotFoundError())
        }

        const hashPassword = await this.hashGenerator.hash(password)

        transporter.password = hashPassword

        await this.repo.save(transporter);

        return right({ transporter })

    }
}