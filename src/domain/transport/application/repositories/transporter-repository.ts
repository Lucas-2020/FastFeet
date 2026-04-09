import { PaginationParams } from "@/core/repositorioes/pagination-params";
import { Transporter } from "@/domain/transport/enterprise/entities/transporter";

export abstract class TransporterRepository {
    abstract create(transporter: Transporter): Promise<void>
    abstract save(transporter: Transporter): Promise<void>
    abstract findById(id: string): Promise<Transporter | null>
    abstract findByCPF(cpf: string): Promise<Transporter | null>
    abstract findMany(params: PaginationParams): Promise<Transporter[]>
    abstract delete(transporter: Transporter): Promise<void>
}