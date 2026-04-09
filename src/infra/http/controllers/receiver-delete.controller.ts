import { BadRequestException, Delete, Param } from "@nestjs/common";
import { Controller, HttpCode } from "@nestjs/common";
import { CurrentUser } from "../../auth/current-user-decorator";
import type { TypeTokenAuth } from "../../auth/jwt.strategy";
import { DeleteReceiverUseCase } from "@/domain/transport/application/use-cases/receiver-delete";

@Controller("/receiver/:id")
export class DeleteReceiverController {

    constructor(private useCase: DeleteReceiverUseCase) { }

    @Delete()
    @HttpCode(204)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Param('id') receiverId: string
    ) {

        const userId = user.sub

        const result = await this.useCase.execute({
            adminId: userId,
            receiverId
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }

}