import { Entity } from "@/core/entities/entity";
import type { UniqueEntityID } from "@/core/entities/unique-entity-id";

export enum TransporterRole {
    ADMIN = 'ADMIN',
    DELIVERYPERSON = 'DELIVERYPERSON',
}

export interface TransporterProps {
    name: string
    cpf: string
    password: string
    role: TransporterRole
}

export class Transporter extends Entity<TransporterProps> {

    isAdmin() {
        return this.props.role === TransporterRole.ADMIN
    }

    isDeliveryPerson() {
        return this.props.role === TransporterRole.DELIVERYPERSON
    }

    /**
     * GETs
     */
    get name() {
        return this.props.name
    }

    get cpf() {
        return this.props.cpf
    }

    get password() {
        return this.props.password
    }

    get role() {
        return this.props.role
    }

    /**
     * SETs
     */
    set name(name: string) {
        this.props.name = name
    }

    set cpf(cpf: string) {
        this.props.cpf = cpf
    }

    set password(password: string) {
        this.props.password = password
    }

    static create(props: TransporterProps, id?: UniqueEntityID) {
        const profile = new Transporter(props, id)

        return profile
    }

}