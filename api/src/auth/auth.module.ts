import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import {UsersModule} from "../models/users/users.module";
import {JwtModule} from "@nestjs/jwt";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {Reflector} from "@nestjs/core";

@Module({
  imports: [
      UsersModule,
      JwtModule.registerAsync({
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
            global:true,
          secret: configService.get('JWT_SECRET'),
          signOptions: {expiresIn: configService.get('JWT_EXPIRE_IN' ) || '8h'}
        }),
        inject: [ConfigService],
      })
  ],
  providers: [AuthService, Reflector],
  controllers: [AuthController],
  exports: [AuthService]
})


export class AuthModule {}
