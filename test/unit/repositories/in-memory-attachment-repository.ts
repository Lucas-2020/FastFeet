import { AttachmentRepository } from "@/domain/transport/application/repositories/attachment-repository"
import { Attachment } from "@/domain/transport/enterprise/entities/attachment"

export class InMemoryAttachmentRepository implements AttachmentRepository {
    public items: Attachment[] = []

    async create(attachment: Attachment) {
        this.items.push(attachment)
    }

}