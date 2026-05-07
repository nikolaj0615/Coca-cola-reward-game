import { Module } from '@nestjs/common';
import { GiftsService } from './gifts.service';
import { GiftsController } from './gifts.controller';
import {TypeOrmModule} from "@nestjs/typeorm";
import {Gift} from "./entities/gift.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Gift])],
  providers: [GiftsService],
  controllers: [GiftsController],
  exports: [GiftsService]
})
export class GiftsModule {}
