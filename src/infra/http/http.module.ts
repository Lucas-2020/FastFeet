
import { Module } from "@nestjs/common";
import { RegisterTransporterController } from "./controllers/transporter-register.controller";
import { RegisterTransporterUseCase } from "@/domain/transport/application/use-cases/transporter-register";
import { DatabaseModule } from "../database/prisma/database.module";
import { CryptographyModule } from "../cryptography/cryptography.module";
import { AuthenticateTransporterController } from "./controllers/transporter-authenticate.controller";
import { AuthenticateTransporterUseCase } from "@/domain/transport/application/use-cases/transporter-authenticate";
import { EditTransporterController } from "./controllers/transporter-edit.controller";
import { EditTransporterUseCase } from "@/domain/transport/application/use-cases/transporter-edit";
import { DeleteTransporterController } from "./controllers/transporter-delete.controller";
import { DeleteTransporterUseCase } from "@/domain/transport/application/use-cases/transporter-delete";
import { FetchTransporterController } from "./controllers/transporter-fetch.controller";
import { FetchTransporterUseCase } from "@/domain/transport/application/use-cases/transporter-fetch";
import { EditPasswordController } from "./controllers/transporter-edit-password.controller";
import { EditPasswordUseCase } from "@/domain/transport/application/use-cases/transporter-edit-password";
import { CreateReceiverController } from "./controllers/receiver-create.controller";
import { CreateReceiverUseCase } from "@/domain/transport/application/use-cases/receiver-create";
import { EditReceiverController } from "./controllers/receiver-edit.controller";
import { EditReceiverUseCase } from "@/domain/transport/application/use-cases/receiver-edit";
import { FetchReceiverController } from "./controllers/receiver-fetch.controller";
import { FetchReceiverUseCase } from "@/domain/transport/application/use-cases/receiver-fetch";
import { DeleteReceiverController } from "./controllers/receiver-delete.controller";
import { DeleteReceiverUseCase } from "@/domain/transport/application/use-cases/receiver-delete";
import { CreateOrderController } from "./controllers/order-create.controller";
import { CreateOrderUseCase } from "@/domain/transport/application/use-cases/order-create";
import { EditOrderController } from "./controllers/order-edit.controller";
import { EditOrderUseCase } from "@/domain/transport/application/use-cases/order-edit";
import { FetchOrderController } from "./controllers/order-fetch.controller";
import { FetchOrderUseCase } from "@/domain/transport/application/use-cases/order-fetch";
import { FetchOrderByTransporterController } from "./controllers/order-fetch-by-transporter.controller";
import { FetchOrderByTransporterUseCase } from "@/domain/transport/application/use-cases/order-fetch-by-transporter";
import { DeleteOrderController } from "./controllers/order-delete.controller";
import { DeleteOrderUseCase } from "@/domain/transport/application/use-cases/order-delete";
import { WithdrawOrderController } from "./controllers/order-withdraw.controller";
import { WithdrawOrderUseCase } from "@/domain/transport/application/use-cases/order-withdraw";
import { DeliveryOrderController } from "./controllers/order-delivery.controller";
import { DeliveryOrderUseCase } from "@/domain/transport/application/use-cases/order-delivery";
import { ReturnOrderController } from "./controllers/order-return.controller";
import { ReturnOrderUseCase } from "@/domain/transport/application/use-cases/order-return";
import { UploadAttachmentController } from "./controllers/upload-attachment.controller";
import { UplaodAndCreateAttachmentUseCase } from "@/domain/transport/application/use-cases/upload-and-create-attachment";
import { StorageModule } from "../storage/storage.module";

@Module({
    imports: [DatabaseModule, CryptographyModule, StorageModule],
    controllers: [
        RegisterTransporterController,
        AuthenticateTransporterController,
        EditTransporterController,
        DeleteTransporterController,
        FetchTransporterController,
        EditPasswordController,
        CreateReceiverController,
        EditReceiverController,
        FetchReceiverController,
        DeleteReceiverController,
        CreateOrderController,
        EditOrderController,
        FetchOrderController,
        FetchOrderByTransporterController,
        DeleteOrderController,
        WithdrawOrderController,
        DeliveryOrderController,
        ReturnOrderController,
        UploadAttachmentController
    ],
    providers: [
        RegisterTransporterUseCase,
        AuthenticateTransporterUseCase,
        EditTransporterUseCase,
        DeleteTransporterUseCase,
        FetchTransporterUseCase,
        EditPasswordUseCase,
        CreateReceiverUseCase,
        EditReceiverUseCase,
        FetchReceiverUseCase,
        DeleteReceiverUseCase,
        CreateOrderUseCase,
        EditOrderUseCase,
        FetchOrderUseCase,
        FetchOrderByTransporterUseCase,
        DeleteOrderUseCase,
        WithdrawOrderUseCase,
        DeliveryOrderUseCase,
        ReturnOrderUseCase,
        UplaodAndCreateAttachmentUseCase
    ]
})
export class HttpModule { }