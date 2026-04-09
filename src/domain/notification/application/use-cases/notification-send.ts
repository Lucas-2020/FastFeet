import { Either, right } from "@/core/either"
import { Injectable } from "@nestjs/common"
import { NotificationRepository } from "../repositories/notification-repository"
import { UniqueEntityID } from "@/core/entities/unique-entity-id"
import { Notification } from "../../enterprise/entities/notification"


interface UseCaseRequest {
    recipientId: string
    title: string
    content: string
}

type UseCaseResponse = Either<null, {
    notification: Notification
}>

@Injectable()
export class SendNotificationUseCase {
    constructor(private repo: NotificationRepository) { }

    async execute({ recipientId, title, content }: UseCaseRequest): Promise<UseCaseResponse> {

        const notification = Notification.create({
            recipientId: new UniqueEntityID(recipientId),
            title,
            content
        })

        await this.repo.create(notification);

        return right({ notification })


    }
}