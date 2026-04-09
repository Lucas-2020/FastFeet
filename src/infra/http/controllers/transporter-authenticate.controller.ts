import { BadRequestException, UnauthorizedException, UsePipes } from "@nestjs/common";
import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import z from "zod";
import { Public } from "@/infra/auth/public";
import { AuthenticateTransporterUseCase } from "@/domain/transport/application/use-cases/transporter-authenticate";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import { WrongCredentialsError } from "@/domain/transport/application/use-cases/errors/wrong-credentials-error";

const bodySchema = z.object({
    cpf: z.string(),
    password: z.string()
})

type TypeSchema = z.infer<typeof bodySchema>

@Controller("/authenticate")
@Public()
export class AuthenticateTransporterController {

    constructor(
        private useCase: AuthenticateTransporterUseCase,
    ) { }

    @Post()
    @HttpCode(201)
    @UsePipes(new ZodValidationPipe(bodySchema))
    async handle(@Body() body: TypeSchema) {

        const { cpf, password } = bodySchema.parse(body);

        const result = await this.useCase.execute({
            cpf,
            password
        })

        if (result.isLeft()) {
            const error = result.value

            switch (error.constructor) {
                case WrongCredentialsError:
                    throw new UnauthorizedException(error.message)
                default:
                    throw new BadRequestException(error.message)
            }
        }


        const { accessToken } = result.value

        return {
            access_token: accessToken
        }

    }
}