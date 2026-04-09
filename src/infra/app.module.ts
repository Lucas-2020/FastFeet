import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { envSchema } from './env';
import { EnvService } from './env.service';
import { HttpModule } from './http/http.module';
import { AuthModule } from './auth/auth.module';
import { EventsModule } from './events/events.module';

@Module({
  imports: [
    ConfigModule.forRoot({ validate: env => envSchema.parse(env), isGlobal: true }),
    AuthModule,
    HttpModule,
    EventsModule
  ],
  providers: [EnvService],
})
export class AppModule { }
