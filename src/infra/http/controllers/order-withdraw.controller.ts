import { BadRequestException, Param, Patch } from "@nestjs/common";
import { Controller, HttpCode } from "@nestjs/common";
import { WithdrawOrderUseCase } from "@/domain/transport/application/use-cases/order-withdraw";

@Controller("/withdraw/:orderId/transporter/:transporterId")
export class WithdrawOrderController {

    constructor(private useCase: WithdrawOrderUseCase) { }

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