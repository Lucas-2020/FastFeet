import { Either, left, right } from "@/core/either"
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error"
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error"
import { Injectable } from "@nestjs/common"
import { NotificationRepository } from "../repositories/notification-repository"
import { Notification } from "../../enterprise/entities/notification"


interface UseCaseRequest {
    recipientId: string
    notificationId: string
}

type UseCaseResponse = Either<ResourceNotFoundError | NotAllowedError, {
    notification: Notification
}>

@Injectable()
export class ReadNotificationUseCase {
    constructor(private repo: NotificationRepository) { }

    async execute({ recipientId, notificationId }: UseCaseRequest): Promise<UseCaseResponse> {
        const notification = await this.repo.findById(notificationId)

        if (!notification) {
            return left(new ResourceNotFoundError())
        }

        if (recipientId !== notification.recipientId.toValue()) {
            return left(new NotAllowedError())
        }

        notification.read()

        await this.repo.save(notification);

        return right({ notification })


    }
}