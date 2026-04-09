import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryAttachmentRepository } from './repositories/in-memory-attachment-repository';
import { FakeUploader } from './storage/fake-uploader';
import { UplaodAndCreateAttachmentUseCase } from '@/domain/transport/application/use-cases/upload-and-create-attachment';
import { InvalidAttachmentType } from '@/domain/transport/application/use-cases/errors/invalid-attachment-type';

let inMemoryRepository: InMemoryAttachmentRepository
let fakeUploader: FakeUploader

let sut: UplaodAndCreateAttachmentUseCase

describe('Upload and create attachment', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryAttachmentRepository()
        fakeUploader = new FakeUploader()

        sut = new UplaodAndCreateAttachmentUseCase(inMemoryRepository, fakeUploader)
    })

    it('Should be able to upload and create an attachment', async () => {

        const result = await sut.execute({
            fileName: 'product.png',
            fileType: 'image/png',
            body: Buffer.from('')
        })

        expect(result.isRight()).toBe(true)
        expect(result.value).toEqual({
            attachment: inMemoryRepository.items[0]
        })
        expect(fakeUploader.uploads).toHaveLength(1)
        expect(fakeUploader.uploads[0]).toEqual(
            expect.objectContaining({
                fileName: 'product.png'
            })
        )

    })

    it('Should not be able to upload an attachment with invalid file type', async () => {

        const result = await sut.execute({
            fileName: 'product.mp3',
            fileType: 'audio/mpeg',
            body: Buffer.from('')
        })


        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(InvalidAttachmentType)

    })

})