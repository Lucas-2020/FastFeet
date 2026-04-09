import { Uploader } from "@/domain/transport/application/storage/uploader";
import { Module } from "@nestjs/common";
import { S3Storage } from "./s3-storage";

@Module({
    providers: [
        {
            provide: Uploader,
            useClass: S3Storage
        }
    ],
    exports: [
        Uploader
    ]
})
export class StorageModule { }