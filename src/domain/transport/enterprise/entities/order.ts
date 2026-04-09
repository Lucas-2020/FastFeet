import type { UniqueEntityID } from "@/core/entities/unique-entity-id";
import { OrderAttachmentList } from "./order-attachment-list";
import { Optional } from "@/core/types/optional";
import { OrderDeliveredEvent } from "../events/order-delivered-event";
import { AggregateRoot } from "@/core/entities/aggregate-root";
import { OrderReturnedEvent } from "../events/order-returned-event";
import { OrderWithdrawnEvent } from "../events/order-withdrawn-event";

export interface OrderProps {
    transporterId?: UniqueEntityID | null
    receiverId: UniqueEntityID
    product: string
    postingDate: Date
    withdrawalDate?: Date | null
    deliveryDate?: Date | null
    returnDate?: Date | null
    createdAt: Date
    updatedAt?: Date | null
    attachments: OrderAttachmentList
}

export class Order extends AggregateRoot<OrderProps> {

    // GETS
    get transporterId() {
        return this.props.transporterId
    }
    get receiverId() {
        return this.props.receiverId
    }
    get product() {
        return this.props.product
    }
    get postingDate() {
        return this.props.postingDate
    }
    get withdrawalDate() {
        return this.props.withdrawalDate
    }
    get deliveryDate() {
        return this.props.deliveryDate
    }
    get returnDate() {
        return this.props.returnDate
    }
    get createdAt() {
        return this.props.createdAt
    }
    get updatedAt() {
        return this.props.updatedAt
    }
    get attachments() {
        return this.props.attachments;
    }

    // SETS
    private changeSomething() {
        this.props.updatedAt = new Date()
    }

    set product(product: string) {
        this.props.product = product
        this.changeSomething()
    }

    set withdrawalDate(withdrawalDate: Date | null | undefined) {

        // Add an event in "pub/sub" to notificate the receiver
        if (withdrawalDate && withdrawalDate !== this.props.withdrawalDate) {
            this.addDomainEvent(new OrderWithdrawnEvent(this, withdrawalDate))
        }

        this.props.withdrawalDate = withdrawalDate
        this.changeSomething()
    }

    set deliveryDate(deliveryDate: Date | null | undefined) {

        // Add an event in "pub/sub" to notificate the receiver
        if (deliveryDate && deliveryDate !== this.props.deliveryDate) {
            this.addDomainEvent(new OrderDeliveredEvent(this, deliveryDate))
        }

        this.props.deliveryDate = deliveryDate
        this.changeSomething()
    }

    set returnDate(returnDate: Date | null | undefined) {

        // Add an event in "pub/sub" to notificate the receiver
        if (returnDate && returnDate !== this.props.returnDate) {
            this.addDomainEvent(new OrderReturnedEvent(this, returnDate))
        }

        this.props.returnDate = returnDate
        this.changeSomething()
    }

    set attachments(attachments: OrderAttachmentList) {
        this.props.attachments = attachments
        this.changeSomething()
    }

    static create(props: Optional<OrderProps, 'postingDate' | 'createdAt' | 'attachments'>, id?: UniqueEntityID) {
        const order = new Order({
            ...props,
            attachments: props.attachments ?? new OrderAttachmentList(),
            postingDate: props.postingDate ?? new Date(),
            createdAt: props.createdAt ?? new Date()
        }, id)

        return order
    }

}