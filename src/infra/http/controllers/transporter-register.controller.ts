import { BadRequestException, ConflictException, UsePipes } from "@nestjs/common";
import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import z from "zod";
import { ZodValidationPipe } from "../pipes/zod-validation.pipe";
import { RegisterTransporterUseCase } from "@/domain/transport/application/use-cases/transporter-register";
import { TransporterAlreadyExistError } from "@/domain/transport/application/use-cases/errors/transporter-already-exist-error";
import { TransporterRole } from "@/domain/transport/enterprise/entities/transporter";
import { Public } from "@/infra/auth/public";

const bodySchema = z.object({
    name: z.string(),
    cpf: z.string(),
    password: z.string(),
    admin: z.boolean().default(false)
})

type TypeSchema = z.infer<typeof bodySchema>

@Controller("/transporter")
@Public()
export class RegisterTransporterController {

    constructor(private useCase: RegisterTransporterUseCase) { }

    @Post()
    @HttpCode(201)
    @UsePipes(new ZodValidationPipe(bodySchema))
    async handle(@Body() body: TypeSchema) {

        const { name, cpf, password, admin } = bodySchema.parse(body);

        const result = await this.useCase.execute({
            name,
            cpf,
            password,
            role: admin ? TransporterRole.ADMIN : TransporterRole.DELIVERYPERSON
        })

        if (result.isLeft()) {
            const error = result.value

            switch (error.constructor) {
                case TransporterAlreadyExistError:
                    throw new ConflictException(error.message)
                default:
                    throw new BadRequestException(error.message)
            }
        }
    }
}