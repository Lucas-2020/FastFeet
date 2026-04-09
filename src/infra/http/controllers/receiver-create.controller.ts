import { BadRequestException, UsePipes } from "@nestjs/common";
import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import z from "zod";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import { CreateReceiverUseCase } from "@/domain/transport/application/use-cases/receiver-create";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import type { TypeTokenAuth } from "@/infra/auth/jwt.strategy";

const bodySchema = z.object({
    name: z.string(),
    phone: z.string(),
    cep: z.string(),
    address: z.string(),
    number: z.string(),
    neighborhood: z.string(),
    city: z.string(),
    state: z.string()
})

type TypeSchema = z.infer<typeof bodySchema>

@Controller("/receiver")
export class CreateReceiverController {

    constructor(private useCase: CreateReceiverUseCase) { }

    @Post()
    @HttpCode(201)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Body(new ZodValidationPipe(bodySchema)) body: TypeSchema
    ) {

        const userId = user.sub
        const { name, phone, cep, address, number, neighborhood, city, state } = bodySchema.parse(body);

        const result = await this.useCase.execute({
            adminId: userId,
            name,
            phone,
            cep,
            address,
            number,
            neighborhood,
            city,
            state
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }
}