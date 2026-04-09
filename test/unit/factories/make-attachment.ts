import { faker } from '@faker-js/faker'
import { Attachment, AttachmentProps } from '@/domain/transport/enterprise/entities/attachment';
import { UniqueEntityID } from '@/core/entities/unique-entity-id';

export function makeAttachment(
    override: Partial<AttachmentProps> = {},
    id?: UniqueEntityID
) {
    const attachment = Attachment.create({
        title: faker.lorem.slug(),
        url: faker.lorem.slug(),
        ...override
    }, id)

    return attachment
}