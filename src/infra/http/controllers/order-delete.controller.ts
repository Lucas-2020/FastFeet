import { BadRequestException, Delete, Param } from "@nestjs/common";
import { Controller, HttpCode } from "@nestjs/common";
import { CurrentUser } from "../../auth/current-user-decorator";
import type { TypeTokenAuth } from "../../auth/jwt.strategy";
import { DeleteOrderUseCase } from "@/domain/transport/application/use-cases/order-delete";

@Controller("/order/:id")
export class DeleteOrderController {

    constructor(private useCase: DeleteOrderUseCase) { }

    @Delete()
    @HttpCode(204)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Param('id') orderId: string
    ) {

        const userId = user.sub

        const result = await this.useCase.execute({
            adminId: userId,
            orderId
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }

}