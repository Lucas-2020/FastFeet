import { PaginationParams } from "@/core/repositorioes/pagination-params";
import { Receiver } from "@/domain/transport/enterprise/entities/receiver";

export abstract class ReceiverRepository {
    abstract create(receiver: Receiver): Promise<void>
    abstract save(receiver: Receiver): Promise<void>
    abstract findById(id: string): Promise<Receiver | null>
    abstract findMany(params: PaginationParams): Promise<Receiver[]>
    abstract delete(receiver: Receiver): Promise<void>
}