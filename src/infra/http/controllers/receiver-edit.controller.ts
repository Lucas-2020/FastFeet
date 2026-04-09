import { BadRequestException, Param, Put } from "@nestjs/common";
import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { CurrentUser } from "../../auth/current-user-decorator";
import type { TypeTokenAuth } from "../../auth/jwt.strategy";
import { EditReceiverUseCase } from "@/domain/transport/application/use-cases/receiver-edit";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import z from "zod";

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

@Controller("/receiver/:id")
export class EditReceiverController {

    constructor(private useCase: EditReceiverUseCase) { }

    @Put()
    @HttpCode(204)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Body(new ZodValidationPipe(bodySchema)) body: TypeSchema,
        @Param('id') receiverId: string
    ) {

        const userId = user.sub
        const { name, phone, cep, address, number, neighborhood, city, state } = body

        const result = await this.useCase.execute({
            adminId: userId,
            receiverId,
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