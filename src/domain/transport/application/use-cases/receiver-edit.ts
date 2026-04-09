import { Either, left, right } from "@/core/either";
import { ReceiverRepository } from "../repositories/receiver-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import { Receiver } from "../../enterprise/entities/receiver";
import { TransporterRepository } from "../repositories/transporter-repository";
import { Injectable } from "@nestjs/common";

interface UseCaseRequest {
    adminId: string
    receiverId: string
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
export class EditReceiverUseCase {
    constructor(
        private repo: ReceiverRepository,
        private transporterRepo: TransporterRepository
    ) { }

    async execute({ adminId, receiverId, name, phone, cep, address, number, neighborhood, city, state }: UseCaseRequest): Promise<UseCaseResponse> {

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
        const receiver = await this.repo.findById(receiverId)

        if (!receiver) {
            return left(new ResourceNotFoundError())
        }

        receiver.name = name
        receiver.phone = phone
        receiver.cep = cep
        receiver.address = address
        receiver.number = number
        receiver.neighborhood = neighborhood
        receiver.city = city
        receiver.state = state

        await this.repo.save(receiver);

        return right({ receiver })

    }
}