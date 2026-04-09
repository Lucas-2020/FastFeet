import { Transporter, TransporterRole } from "@/domain/transport/enterprise/entities/transporter"
import { TransporterRepository } from "@/domain/transport/application/repositories/transporter-repository"
import { HashGenerator } from "../cryptography/hash-generator"
import { Injectable } from "@nestjs/common"
import { Either, left, right } from "@/core/either"
import { TransporterAlreadyExistError } from "./errors/transporter-already-exist-error"

interface UseCaseRequest {
    name: string
    cpf: string
    password: string
    role: TransporterRole
}

type UseCaseResponse = Either<TransporterAlreadyExistError, {
    transporter: Transporter
}>

@Injectable()
export class RegisterTransporterUseCase {
    constructor(
        private repo: TransporterRepository,
        private hashGenerator: HashGenerator
    ) { }

    async execute({ name, cpf, password, role }: UseCaseRequest): Promise<UseCaseResponse> {

        const transporterWithSameCPF = await this.repo.findByCPF(cpf)

        if (transporterWithSameCPF) {
            return left(new TransporterAlreadyExistError(cpf))
        }

        const hashPassword = await this.hashGenerator.hash(password)

        const transporter = Transporter.create({
            name,
            cpf,
            password: hashPassword,
            role
        })

        await this.repo.create(transporter)

        return right({
            transporter
        })

    }
}