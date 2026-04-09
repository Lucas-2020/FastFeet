import { Entity } from "@/core/entities/entity";
import type { UniqueEntityID } from "@/core/entities/unique-entity-id";

export interface ReceiverProps {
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

export class Receiver extends Entity<ReceiverProps> {

    /**
     * GETs
     */
    get adminId() {
        return this.props.adminId
    }

    get name() {
        return this.props.name
    }

    get phone() {
        return this.props.phone
    }

    get cep() {
        return this.props.cep
    }

    get address() {
        return this.props.address
    }

    get number() {
        return this.props.number
    }

    get neighborhood() {
        return this.props.neighborhood
    }

    get city() {
        return this.props.city
    }

    get state() {
        return this.props.state
    }

    /**
     * SETs
     */
    set name(name: string) {
        this.props.name = name
    }

    set phone(phone: string) {
        this.props.phone = phone
    }

    set cep(cep: string) {
        this.props.cep = cep
    }

    set address(address: string) {
        this.props.address = address
    }

    set number(number: string) {
        this.props.number = number
    }

    set neighborhood(neighborhood: string) {
        this.props.neighborhood = neighborhood
    }

    set city(city: string) {
        this.props.city = city
    }

    set state(state: string) {
        this.props.state = state
    }

    static create(props: ReceiverProps, id?: UniqueEntityID) {
        const receiver = new Receiver(props, id)

        return receiver
    }

}