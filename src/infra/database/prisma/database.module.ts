import { Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service";
import { TransporterRepository } from "@/domain/transport/application/repositories/transporter-repository";
import { PrismaTransporterRepository } from "./repositories/prisma-transporter.repository";
import { ReceiverRepository } from "@/domain/transport/application/repositories/receiver-repository";
import { PrismaReceiverRepository } from "./repositories/prisma-receiver.repository";
import { OrderRepository } from "@/domain/transport/application/repositories/order-repository";
import { PrismaOrderRepository } from "./repositories/prisma-order.repository";
import { AttachmentRepository } from "@/domain/transport/application/repositories/attachment-repository";
import { PrismaAttachmentRepository } from "./repositories/prisma-attachment.repository";
import { NotificationRepository } from "@/domain/notification/application/repositories/notification-repository";
import { PrismaNotificationRepository } from "./repositories/prisma-notification.repository";

@Module({
    imports: [],
    providers: [
        PrismaService,
        {
            provide: TransporterRepository,
            useClass: PrismaTransporterRepository
        },
        {
            provide: ReceiverRepository,
            useClass: PrismaReceiverRepository
        },
        {
            provide: OrderRepository,
            useClass: PrismaOrderRepository
        },
        {
            provide: AttachmentRepository,
            useClass: PrismaAttachmentRepository
        },
        {
            provide: NotificationRepository,
            useClass: PrismaNotificationRepository
        }
    ],
    exports: [
        PrismaService,
        TransporterRepository,
        ReceiverRepository,
        OrderRepository,
        AttachmentRepository,
        NotificationRepository
    ]
})
export class DatabaseModule {

}