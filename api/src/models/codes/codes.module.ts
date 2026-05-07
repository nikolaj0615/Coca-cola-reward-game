import { Module } from '@nestjs/common';
import { CodesController } from './codes.controller';
import { CodesService } from './codes.service';
import {TypeOrmModule} from "@nestjs/typeorm";
import {Codes} from "./entities/codes.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Codes])],
  controllers: [CodesController],
  providers: [CodesService],
  exports: [CodesService]
})
export class CodesModule {}
