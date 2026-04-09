import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryNotificationRepository } from './repositories/in-memory-notification-repository';
import { SendNotificationUseCase } from '@/domain/notification/application/use-cases/notification-send';

let inMemoryRepository: InMemoryNotificationRepository
let sut: SendNotificationUseCase

describe('Create Notification', () => {

    beforeEach(() => {
        inMemoryRepository = new InMemoryNotificationRepository()
        sut = new SendNotificationUseCase(inMemoryRepository)
    })

    it('Should be able to send a notification', async () => {

        const result = await sut.execute({
            recipientId: '1',
            title: 'Nova notificação',
            content: 'Conteúdo da notificação'
        })

        expect(result.isRight()).toBe(true)
        expect(inMemoryRepository.items[0]).toEqual(result.value?.notification)

    })

})