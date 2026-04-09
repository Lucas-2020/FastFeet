import { Transporter, TransporterRole } from "@/domain/transport/enterprise/entities/transporter";
import { UserRole } from "@prisma/client";

export class TransporterPresenter {
    static toHTTP(transporter: Transporter) {
        return {
            name: transporter.name,
            cpf: transporter.cpf,
            password: transporter.password,
            role: transporter.role === UserRole.ADMIN
                ? TransporterRole.ADMIN
                : TransporterRole.DELIVERYPERSON,
        }
    }
}