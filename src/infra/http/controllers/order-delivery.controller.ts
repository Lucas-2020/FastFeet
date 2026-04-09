import { BadRequestException, Body, Param, Patch } from "@nestjs/common";
import { Controller, HttpCode } from "@nestjs/common";
import { DeliveryOrderUseCase } from "@/domain/transport/application/use-cases/order-delivery";
import z from "zod";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";

const bodySchema = z.object({
    attachments: z.array(z.string().uuid())
})

type TypeSchema = z.infer<typeof bodySchema>

@Controller("/delivery/:orderId/transporter/:transporterId")
export class DeliveryOrderController {

    constructor(private useCase: DeliveryOrderUseCase) { }

    @Patch()
    @HttpCode(204)
    async handle(
        @Param('orderId') orderId: string,
        @Param('transporterId') transporterId: string,
        @Body(new ZodValidationPipe(bodySchema)) body: TypeSchema
    ) {

        const { attachments } = body

        const result = await this.useCase.execute({
            orderId,
            transporterId,
            attachmentsId: attachments
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }

}