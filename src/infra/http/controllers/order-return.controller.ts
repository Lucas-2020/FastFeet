import { BadRequestException, Param, Patch } from "@nestjs/common";
import { Controller, HttpCode } from "@nestjs/common";
import { ReturnOrderUseCase } from "@/domain/transport/application/use-cases/order-return";

@Controller("/return/:orderId/transporter/:transporterId")
export class ReturnOrderController {

    constructor(private useCase: ReturnOrderUseCase) { }

    @Patch()
    @HttpCode(204)
    async handle(
        @Param('orderId') orderId: string,
        @Param('transporterId') transporterId: string
    ) {

        const result = await this.useCase.execute({
            orderId,
            transporterId
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }
    }

}