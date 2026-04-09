import { FetchOrderByTransporterUseCase } from "@/domain/transport/application/use-cases/order-fetch-by-transporter";
import { BadRequestException, Get, Param, Query } from "@nestjs/common";
import { Controller, HttpCode } from "@nestjs/common";
import z from "zod";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import { OrderPresenter } from "../presenters/order-presenter";

const querySchema = z.string().optional().default("1").transform(Number).pipe(
    z.number().min(1)
)

type TypeQuery = z.infer<typeof querySchema>

@Controller("/order/:transporterId")
export class FetchOrderByTransporterController {

    constructor(private useCase: FetchOrderByTransporterUseCase) { }

    @Get()
    @HttpCode(200)
    async handle(
        @Query("page", new ZodValidationPipe(querySchema)) page: TypeQuery,
        @Param('transporterId') transporterId: string
    ) {

        const result = await this.useCase.execute({
            transporterId: transporterId,
            page
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }

        const order = result.value?.order

        return { order: order?.map(OrderPresenter.toHTTP) }

    }

}