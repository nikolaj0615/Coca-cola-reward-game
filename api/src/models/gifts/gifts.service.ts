import { Injectable } from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {Gift} from "./entities/gift.entity";
import {Repository} from "typeorm";
import {INITIAL_GIFTS} from "../../config/gifts.config";
import {GiftStats} from "./gifts.interface";

@Injectable()
export class GiftsService {
    constructor(
        @InjectRepository(Gift)
        private readonly giftRepository: Repository<Gift>,
    ) {}

    async findAll(): Promise<GiftStats[]> {
        const gifts = await this.giftRepository.find({relations: ['codes']});

        return gifts.map(gift => ({
            id: gift.id,
            name: gift.name,
            total: gift.codes?.length ?? 0,
            used: gift.codes?.filter(c => c.isUsed).length ?? 0,
            available: gift.codes?.filter(c => !c.isUsed).length ?? 0,
        }));
    }

//initial database seed
    async onApplicationBootstrap() {
        for (const name of INITIAL_GIFTS) {
            const exists = await this.giftRepository.findOne({ where: { name } });
            if (!exists) {
                await this.giftRepository.save({ name });
            }
        }
    }


}

