import { Module } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { ClientsController } from './clients.controller';
import {TypeOrmModule} from "@nestjs/typeorm";
import {Client} from "./entities/client.entity";
import {CodesModule} from "../codes/codes.module";
import {JwtModule} from "@nestjs/jwt";
import {ConfigService} from "@nestjs/config";
import {ConfirmationImageService} from "./confirmation-image.service";

@Module({
  imports: [
      TypeOrmModule.forFeature([Client]),
      CodesModule,
      JwtModule.registerAsync({
          useFactory: (configService: ConfigService) => ({
              secret: configService.get('JWT_SECRET'),
          }),
          inject: [ConfigService],
      }),
  ],
  providers: [ClientsService,ConfirmationImageService],
  controllers: [ClientsController],
  exports:[ClientsService]
})
export class ClientsModule {}
