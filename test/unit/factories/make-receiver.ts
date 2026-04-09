import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Receiver, ReceiverProps } from '@/domain/transport/enterprise/entities/receiver'
import { faker } from '@faker-js/faker'

/**
 * Factory for UNIT testing
 */
export function makeReceiver(
    override: Partial<ReceiverProps> = {},
    id?: UniqueEntityID
) {
    const receiver = Receiver.create({
        adminId: faker.string.uuid(),
        name: faker.person.fullName(),
        phone: faker.phone.number({ style: 'international' }),
        cep: faker.location.zipCode('########'),
        address: faker.location.streetAddress(),
        number: faker.location.buildingNumber(),
        neighborhood: faker.location.street(),
        city: faker.location.city(),
        state: faker.location.state(),
        ...override
    }, id)

    return receiver
}