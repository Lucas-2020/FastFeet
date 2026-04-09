import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { PrismaAttachmentMapper } from "../mappers/prisma-attachment-mapper";
import { Attachment } from "@/domain/transport/enterprise/entities/attachment";

@Injectable()
export class PrismaAttachmentRepository implements PrismaAttachmentRepository {
    constructor(private prisma: PrismaService) { }

    async create(attachment: Attachment): Promise<void> {
        const data = PrismaAttachmentMapper.toPrisma(attachment)

        await this.prisma.attachment.create({
            data
        })
    }

}