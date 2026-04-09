import { describe, expect, it, vi } from "vitest";
import { AggregateRoot } from "../entities/aggregate-root";
import type { UniqueEntityID } from "../entities/unique-entity-id";
import type { DomainEvent } from "./domain-event";
import { DomainEvents } from "./domain-events";

class CustomAggregateCreated implements DomainEvent {

    public ocurredAt: Date
    private aggregate: CustomAggregate // eslint-disabled-line

    constructor(aggregate: CustomAggregate) {
        this.aggregate = aggregate
        this.ocurredAt = new Date()
    }

    public getAggregateId(): UniqueEntityID {
        return this.aggregate.id
    }
}

class CustomAggregate extends AggregateRoot<null> {
    static create() {
        const aggregate = new CustomAggregate(null)

        aggregate.addDomainEvent(new CustomAggregateCreated(aggregate))

        return aggregate
    }
}

describe('Domain Events', () => {

    it('should be able to dispatch and listen to events', () => {

        const callbackSpy = vi.fn()

        // Subscribe created (listen "created answer" events)
        DomainEvents.register(callbackSpy, CustomAggregateCreated.name)

        // I'm creating a response without saving it to the database.
        const aggregate = CustomAggregate.create()

        // I'm just wanna make sure that the event was created but note executed
        expect(aggregate.domainEvents).toHaveLength(1)

        // I'm saving the response in database and executing the event
        DomainEvents.dispatchEventsForAggregate(aggregate.id)

        // The subscriber listens to the event and does what they are supposed to do.
        expect(callbackSpy).toHaveBeenCalled()
        expect(aggregate.domainEvents).toHaveLength(0)
    })



})