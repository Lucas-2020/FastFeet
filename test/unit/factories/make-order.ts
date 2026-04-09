import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Order, OrderProps } from '@/domain/transport/enterprise/entities/order'
import { faker } from '@faker-js/faker'

/**
 * Factory for UNIT testing
 */
export function makeOrder(
    override: Partial<OrderProps> = {},
    id?: UniqueEntityID
) {
    const order = Order.create({
        transporterId: new UniqueEntityID(),
        receiverId: new UniqueEntityID(),
        product: faker.lorem.sentence(2),
        withdrawalDate: null,
        deliveryDate: null,
        returnDate: null,
        ...override
    }, id)

    return order
}