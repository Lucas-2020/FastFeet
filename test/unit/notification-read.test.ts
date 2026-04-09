import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryNotificationRepository } from './repositories/in-memory-notification-repository';
import { ReadNotificationUseCase } from '@/domain/notification/application/use-cases/notification-read';
import { makeNotification } from './factories/make-notification';
import { UniqueEntityID } from '@/core/entities/unique-entity-id';
import { NotAllowedError } from '@/core/errors/errors/not-allowed-error';

let inMemoryRepository: InMemoryNotificationRepository
let sut: ReadNotificationUseCase

describe('Read Notification', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryNotificationRepository()
        sut = new ReadNotificationUseCase(inMemoryRepository)
    })

    it('Should be able to read a notification', async () => {

        const notification = makeNotification()

        inMemoryRepository.create(notification)

        const result = await sut.execute({
            recipientId: notification.recipientId.toValue(),
            notificationId: notification.id.toValue()
        })

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items[0]?.readAt).toEqual(expect.any(Date))

    })

    it('Should not be able to read a notification from another user', async () => {

        const notification = makeNotification({
            recipientId: new UniqueEntityID('recipient-1')
        })

        inMemoryRepository.create(notification)

        const result = await sut.execute({
            notificationId: notification.id.toValue(),
            recipientId: 'recipient-2'
        })

        expect(result.isLeft()).toBe(true)
        expect(result.value).toBeInstanceOf(NotAllowedError)

    })

})