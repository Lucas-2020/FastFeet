import { PaginationParams } from "@/core/repositorioes/pagination-params";
import { TransporterRepository } from "@/domain/transport/application/repositories/transporter-repository";
import { Transporter } from "@/domain/transport/enterprise/entities/transporter";

export class InMemoryTransporterRepository implements TransporterRepository {
    public items: Transporter[] = []

    async create(transporter: Transporter) {
        this.items.push(transporter)
    }

    async save(transporter: Transporter) {
        this.items.findIndex((item) => item.id === transporter.id)
    }

    async findById(id: string): Promise<Transporter | null> {
        const transporter = this.items.find((item) => item.id.toValue() === id);

        return transporter ?? null
    }

    async findByCPF(cpf: string) {
        const transporter = this.items.find((item) => item.cpf === cpf);

        return transporter ?? null
    }

    async findMany({ page }: PaginationParams) {
        const transporter = this.items
            .sort((a, b) => a.name.localeCompare(b.name))
            .slice((page - 1) * 10, page * 10)

        return transporter
    }

    async delete(transporter: Transporter) {
        const itemIndex = this.items.findIndex((item) => item.id === transporter.id)

        this.items.splice(itemIndex, 1)
    }

}