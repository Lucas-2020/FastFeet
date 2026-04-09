import { BadRequestException, Param, UsePipes } from "@nestjs/common";
import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import z from "zod";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import { CreateOrderUseCase } from "@/domain/transport/application/use-cases/order-create";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import type { TypeTokenAuth } from "@/infra/auth/jwt.strategy";
import { UniqueEntityID } from "@/core/entities/unique-entity-id";

const bodySchema = z.object({
    product: z.string()
})

type TypeSchema = z.infer<typeof bodySchema>

@Controller("/order/:receiverId")
export class CreateOrderController {

    constructor(private useCase: CreateOrderUseCase) { }

    @Post()
    @HttpCode(201)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Body(new ZodValidationPipe(bodySchema)) body: TypeSchema,
        @Param('receiverId') receiverId: string,
    ) {

        const userId = user.sub
        const { product } = bodySchema.parse(body);

        const result = await this.useCase.execute({
            adminId: userId,
            receiverId: new UniqueEntityID(receiverId),
            product
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }
}