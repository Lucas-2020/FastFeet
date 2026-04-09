import { BadRequestException, Param, Put } from "@nestjs/common";
import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { CurrentUser } from "../../auth/current-user-decorator";
import type { TypeTokenAuth } from "../../auth/jwt.strategy";
import { EditOrderUseCase } from "@/domain/transport/application/use-cases/order-edit";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import z from "zod";

const bodySchema = z.object({
    product: z.string()
})

type TypeSchema = z.infer<typeof bodySchema>

@Controller("/order/:id")
export class EditOrderController {

    constructor(private useCase: EditOrderUseCase) { }

    @Put()
    @HttpCode(204)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Body(new ZodValidationPipe(bodySchema)) body: TypeSchema,
        @Param('id') orderId: string
    ) {

        const userId = user.sub
        const { product } = body

        const result = await this.useCase.execute({
            adminId: userId,
            orderId,
            product
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }

}