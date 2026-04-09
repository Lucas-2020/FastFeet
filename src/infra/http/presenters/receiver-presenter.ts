import { Receiver } from "@/domain/transport/enterprise/entities/receiver";
import { UserRole } from "@prisma/client";

export class ReceiverPresenter {
    static toHTTP(receiver: Receiver) {
        return {
            adminId: receiver.adminId,
            name: receiver.name,
            phone: receiver.phone,
            cep: receiver.cep,
            address: receiver.address,
            number: receiver.number,
            neighborhood: receiver.neighborhood,
            city: receiver.city,
            state: receiver.state,
        }
    }
}