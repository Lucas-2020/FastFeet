
import { HashCompare } from "@/domain/transport/application/cryptography/hash-compare";
import { HashGenerator } from "@/domain/transport/application/cryptography/hash-generator";
import { compare, hash } from "bcryptjs";

export class BcryptHasher implements HashGenerator, HashCompare {
    hash(plain: string): Promise<string> {
        return hash(plain, 8)
    }
    compare(plain: string, hash: string): Promise<boolean> {
        return compare(plain, hash)
    }

}