import { FetchReceiverUseCase } from "@/domain/transport/application/use-cases/receiver-fetch";
import { BadRequestException, Get, Query } from "@nestjs/common";
import { Controller, HttpCode } from "@nestjs/common";
import z from "zod";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import type { TypeTokenAuth } from "@/infra/auth/jwt.strategy";
import { ReceiverPresenter } from "../presenters/receiver-presenter";

const querySchema = z.string().optional().default("1").transform(Number).pipe(
    z.number().min(1)
)

type TypeQuery = z.infer<typeof querySchema>

@Controller("/receiver")
export class FetchReceiverController {

    constructor(private useCase: FetchReceiverUseCase) { }

    @Get()
    @HttpCode(200)
    async handle(
        @CurrentUser() user: TypeTokenAuth,
        @Query("page", new ZodValidationPipe(querySchema)) page: TypeQuery
    ) {

        const userId = user.sub

        const result = await this.useCase.execute({
            adminId: userId,
            page
        })

        if (result.isLeft()) {
            throw new BadRequestException()
        }

        const receiver = result.value?.receiver

        return { receiver: receiver?.map(ReceiverPresenter.toHTTP) }

    }

}