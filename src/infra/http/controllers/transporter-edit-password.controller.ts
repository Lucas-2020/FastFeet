import { EditPasswordUseCase } from "@/domain/transport/application/use-cases/transporter-edit-password";
import { BadRequestException, Param, Patch } from "@nestjs/common";
import { Body, Controller, HttpCode } from "@nestjs/common";
import { CurrentUser } from "../../auth/current-user-decorator";
import type { TypeTokenAuth } from "../../auth/jwt.strategy";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import z from "zod";


const bodySchema = z.object({
    password: z.string()
})

type TypeSchema = z.infer<typeof bodySchema>

@Controller("/transporter/:id")
export class EditPasswordController {

    constructor(private useCase: EditPasswordUseCase) { }

    @Patch()
    @HttpCode(204)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Body(new ZodValidationPipe(bodySchema)) body: TypeSchema,
        @Param('id') transporterId: string
    ) {

        const userId = user.sub
        const { password } = body

        const result = await this.useCase.execute({
            adminId: userId,
            transporterId,
            password
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }

}