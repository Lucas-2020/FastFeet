import { BadRequestException, Param, Put } from "@nestjs/common";
import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { CurrentUser } from "../../auth/current-user-decorator";
import type { TypeTokenAuth } from "../../auth/jwt.strategy";
import { EditTransporterUseCase } from "@/domain/transport/application/use-cases/transporter-edit";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import z from "zod";

const bodySchema = z.object({
    name: z.string(),
    cpf: z.string()
})

type TypeSchema = z.infer<typeof bodySchema>

@Controller("/transporter/:id")
export class EditTransporterController {

    constructor(private useCase: EditTransporterUseCase) { }

    @Put()
    @HttpCode(204)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Body(new ZodValidationPipe(bodySchema)) body: TypeSchema,
        @Param('id') transporterId: string
    ) {

        const userId = user.sub
        const { name, cpf } = body

        const result = await this.useCase.execute({
            adminId: userId,
            transporterId,
            name,
            cpf
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }

}