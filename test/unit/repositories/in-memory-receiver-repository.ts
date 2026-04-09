import { PaginationParams } from "@/core/repositorioes/pagination-params";
import { ReceiverRepository } from "@/domain/transport/application/repositories/receiver-repository";
import { Receiver } from "@/domain/transport/enterprise/entities/receiver";

export class InMemoryReceiverRepository implements ReceiverRepository {
    public items: Receiver[] = []

    async create(receiver: Receiver) {
        this.items.push(receiver)
    }

    async save(receiver: Receiver) {
        this.items.findIndex((item) => item.id === receiver.id)
    }

    async findById(id: string): Promise<Receiver | null> {
        const receiver = this.items.find((item) => item.id.toValue() === id);

        return receiver ?? null
    }

    async findMany({ page }: PaginationParams) {
        const receiver = this.items
            .sort((a, b) => a.name.localeCompare(b.name))
            .slice((page - 1) * 10, page * 10)

        return receiver
    }

    async delete(receiver: Receiver) {
        const itemIndex = this.items.findIndex((item) => item.id === receiver.id)

        this.items.splice(itemIndex, 1)
    }

}