import { Injectable } from "@nestjs/common";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Attachment, AttachmentProps } from '@/domain/transport/enterprise/entities/attachment';
import { PrismaAttachmentMapper } from '@/infra/database/prisma/mappers/prisma-attachment-mapper';
import { makeAttachment } from 'test/unit/factories/make-attachment';

@Injectable()
export class AttachmentFactory {
    constructor(private prisma: PrismaService) { }

    async makePrismaAttachment(data: Partial<AttachmentProps> = {}): Promise<Attachment> {
        const attachment = makeAttachment(data)

        await this.prisma.attachment.create({
            data: PrismaAttachmentMapper.toPrisma(attachment)
        })

        return attachment
    }
}