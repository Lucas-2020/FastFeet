import { InvalidAttachmentType } from "@/domain/transport/application/use-cases/errors/invalid-attachment-type";
import { UplaodAndCreateAttachmentUseCase } from "@/domain/transport/application/use-cases/upload-and-create-attachment";
import { BadRequestException, FileTypeValidator, MaxFileSizeValidator, ParseFilePipe, Post, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Controller, HttpCode } from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";

@Controller("/attachment")
export class UploadAttachmentController {
    constructor(private uploadAndCreateAttachment: UplaodAndCreateAttachmentUseCase) { }

    @Post()
    @UseInterceptors(FileInterceptor('file'))
    @HttpCode(201)
    async handle(@UploadedFile(
        new ParseFilePipe({
            validators: [
                new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 2 /*(2MB)*/ }),
                new FileTypeValidator({ fileType: '.(png|jpg|jpeg)' }),
            ],
        }),
    ) file: Express.Multer.File) {
        const result = await this.uploadAndCreateAttachment.execute({
            fileName: file.originalname,
            fileType: file.mimetype,
            body: file.buffer
        })

        if (result.isLeft()) {
            const error = result.value

            switch (error.constructor) {
                case InvalidAttachmentType:
                    throw new BadRequestException(error.message)
                default:
                    throw new BadRequestException(error.message)
            }
        }

        const { attachment } = result.value

        return {
            attachmentId: attachment.id.toValue()
        }

    }
}