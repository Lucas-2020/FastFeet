import { Injectable } from "@nestjs/common"
import { left, right, type Either } from "../../../../core/either"
import { InvalidAttachmentType } from "./errors/invalid-attachment-type"
import { Attachment } from "../../enterprise/entities/attachment"
import { Uploader } from "../storage/uploader"
import { AttachmentRepository } from "../repositories/attachment-repository"

interface UseCaseRequest {
    fileName: string
    fileType: string
    body: Buffer
}

type UseCaseResponse = Either<InvalidAttachmentType, {
    attachment: Attachment
}>

@Injectable()
export class UplaodAndCreateAttachmentUseCase {
    constructor(
        private repository: AttachmentRepository,
        private uploader: Uploader

    ) { }

    async execute({ fileName, fileType, body }: UseCaseRequest): Promise<UseCaseResponse> {

        if (!/^(image\/(jpeg|jpg|png))$/.test(fileType)) {
            return left(new InvalidAttachmentType(fileType))
        }

        const { url } = await this.uploader.upload({
            fileName,
            fileType,
            body
        })

        const attachment = Attachment.create({
            title: fileName,
            url
        })

        await this.repository.create(attachment)

        return right({
            attachment
        })

    }
}