import { Uploader, UploadParams } from "@/domain/transport/application/storage/uploader";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { env } from "../env";
import { randomUUID } from "node:crypto";
import { Injectable } from "@nestjs/common";

@Injectable()
export class S3Storage implements Uploader {
    private client: S3Client

    constructor() {
        this.client = new S3Client({
            region: env.AWS_REGION,
            credentials: {
                accessKeyId: env.AWS_ACCESS_KEY_ID,
                secretAccessKey: env.AWS_SECRET_ACCESS_KEY
            }
        })
    }

    async upload({ fileName, fileType, body }: UploadParams): Promise<{ url: string; }> {
        const uploadId = randomUUID()

        const uniqueFileName = `${uploadId}-${fileName}`

        await this.client.send(
            new PutObjectCommand({
                Bucket: env.AWS_S3_BUCKET,
                Key: uniqueFileName,
                ContentType: fileType,
                Body: body
            })
        )

        return {
            url: uniqueFileName
        }
    }

}