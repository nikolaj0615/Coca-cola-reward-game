import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {Codes} from "./entities/codes.entity";
import {Repository} from "typeorm";
import {CODE_ALREADY_USED, CODE_NOT_FOUND} from "./code.interface";

@Injectable()
export class CodesService {
    constructor(
        @InjectRepository(Codes)
        private readonly codesRepository: Repository<Codes>,
    ) {}

    async validateCode(code: string) {
        const validCode = await this.codesRepository.findOne({ where: { code } });
        if (!validCode) {
            throw new NotFoundException(CODE_NOT_FOUND);
        }
        if (validCode.isUsed) {
            throw new BadRequestException(CODE_ALREADY_USED);
        }
        return validCode;
    }

    async findAll(page:number=1, limit: number=10){
        const [codes, total] = await this.codesRepository.findAndCount({
            relations: ['gift'],
            skip:(page -1) * limit,
            take: limit,
            order:{createdAt: 'DESC'}
        });
        return{
            data: codes,
            total,
            page,
            limit,
            totalPages: Math.ceil(total/limit),
        }
    }


    async importCodes(giftId: string, codes: string[]): Promise<{imported:number, skipped:number}> {
        let imported=0
        let skipped=0

        for  (const code of codes){
            const exists = await this.codesRepository.findOne({where:{code}});

            if(exists){
                skipped++
                continue;
            }
            await this.codesRepository.save({
                code,
                gift:{id:giftId}
            });
            imported++
        }
        return {imported, skipped}

    }

    async save(code: Codes): Promise<Codes> {
        return this.codesRepository.save(code);
    }
}