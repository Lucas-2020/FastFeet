import { BadRequestException, Delete, Param, Put } from "@nestjs/common";
import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { CurrentUser } from "../../auth/current-user-decorator";
import type { TypeTokenAuth } from "../../auth/jwt.strategy";
import { DeleteTransporterUseCase } from "@/domain/transport/application/use-cases/transporter-delete";

@Controller("/transporter/:id")
export class DeleteTransporterController {

    constructor(private useCase: DeleteTransporterUseCase) { }

    @Delete()
    @HttpCode(204)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Param('id') transporterId: string
    ) {

        const userId = user.sub

        const result = await this.useCase.execute({
            adminId: userId,
            transporterId
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }

}