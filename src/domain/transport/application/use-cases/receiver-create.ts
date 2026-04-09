import { Either, left, right } from "@/core/either"
import { Injectable } from "@nestjs/common"
import { Receiver } from "../../enterprise/entities/receiver"
import { ReceiverRepository } from "../repositories/receiver-repository"
import { TransporterRepository } from "../repositories/transporter-repository"
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"

interface UseCaseRequest {
    adminId: string
    name: string
    phone: string
    cep: string
    address: string
    number: string
    neighborhood: string
    city: string
    state: string
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, {
    receiver: Receiver
}>

@Injectable()
export class CreateReceiverUseCase {
    constructor(
        private repo: ReceiverRepository,
        private transporterRepo: TransporterRepository

    ) { }

    async execute({ adminId, name, phone, cep, address, number, neighborhood, city, state }: UseCaseRequest): Promise<UseCaseResponse> {

        /**
         * Check if the person creating this exists and is an administrator.
         */
        const admin = await this.transporterRepo.findById(adminId)

        if (!admin) {
            return left(new ResourceNotFoundError())
        }

        if (!admin.isAdmin()) {
            return left(new NotAllowedError())
        }

        /**
         * Create it
         */
        const receiver = Receiver.create({
            adminId,
            name,
            phone,
            cep,
            address,
            number,
            neighborhood,
            city,
            state
        })

        await this.repo.create(receiver);

        return right({ receiver })


    }
}