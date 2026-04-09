import { Either, left, right } from "@/core/either"
import { Injectable } from "@nestjs/common"
import { WrongCredentialsError } from "./errors/wrong-credentials-error"
import { TransporterRepository } from "../repositories/transporter-repository"
import { HashCompare } from "../cryptography/hash-compare"
import { Encrypter } from "../cryptography/encrypter"

interface UseCaseRequest {
    cpf: string
    password: string
}

type UseCaseResponse = Either<WrongCredentialsError, {
    accessToken: string
}>

@Injectable()
export class AuthenticateTransporterUseCase {
    constructor(
        private repository: TransporterRepository,
        private hashCompare: HashCompare,
        private encrypter: Encrypter
    ) { }

    async execute({ cpf, password }: UseCaseRequest): Promise<UseCaseResponse> {

        const transporter = await this.repository.findByCPF(cpf)

        if (!transporter) {
            return left(new WrongCredentialsError())
        }

        const isPasswordValid = await this.hashCompare.compare(password, transporter.password)

        if (!isPasswordValid) {
            throw left(new WrongCredentialsError())
        }

        const accessToken = await this.encrypter.encrypt({ sub: transporter.id.toValue() })

        return right({
            accessToken: accessToken
        })

    }
}