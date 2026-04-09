import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Transporter, TransporterProps, TransporterRole } from '@/domain/transport/enterprise/entities/transporter'
import { faker } from '@faker-js/faker'
import { fakeCpfGenarator } from 'test/utils/fake-cpf-generator'

/**
 * Factory for UNIT testing
 */
export function makeTransporter(
    override: Partial<TransporterProps> = {},
    id?: UniqueEntityID
) {
    const transporter = Transporter.create({
        name: faker.person.fullName(),
        cpf: fakeCpfGenarator(),
        password: faker.internet.password(),
        role: TransporterRole.DELIVERYPERSON,
        ...override
    }, id)

    return transporter
}