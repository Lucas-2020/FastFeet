import { Module } from '@nestjs/common'
import { DatabaseModule } from '../database/prisma/database.module'
import { SendNotificationUseCase } from '@/domain/notification/application/use-cases/notification-send'
import { ReadNotificationUseCase } from '@/domain/notification/application/use-cases/notification-read'
import { SubscribeOrderDelivered } from '@/domain/notification/application/subscribes/subscribe-order-delivered'
import { SubscribeOrderReturned } from '@/domain/notification/application/subscribes/subscribe-order-returned'
import { SubscribeOrderWithdrawn } from '@/domain/notification/application/subscribes/subscribe-order-withdrawn'

@Module({
    imports: [DatabaseModule],
    providers: [
        SendNotificationUseCase,
        ReadNotificationUseCase,
        SubscribeOrderDelivered,
        SubscribeOrderReturned,
        SubscribeOrderWithdrawn,
    ],
})
export class EventsModule { }