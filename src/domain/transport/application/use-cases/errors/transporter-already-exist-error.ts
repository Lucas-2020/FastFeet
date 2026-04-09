import { UseCaseError } from "@/core/errors/use-case-error";

export class TransporterAlreadyExistError extends Error implements UseCaseError {
    constructor(identifier: string) {
        super(`Transporter with "${identifier}" already exists.`)
    }
}