import {BadRequestException, Injectable} from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";
import {CodesService} from "../codes/codes.service";
import {Client} from "./entities/client.entity";
import {Codes} from "../codes/entities/codes.entity";
import {ConfirmationImageService} from "./confirmation-image.service";

@Injectable()
export class ClientsService {
    constructor(
        @InjectRepository(Client)
        private readonly clientsRepository: Repository<Client>,
        private readonly codesService: CodesService,
        private readonly confirmationImageService: ConfirmationImageService,

    ) {}

    async create(data: {

        fullName: string;
        phone: string;
        documentNumber: string;
        city: string;
        address: string;
        postalCode: string;
        code: string;
        termsAcceptedAt: Date;
        dataConfirmedAt: Date;

    }): Promise<Client> {

        const codeEntity = await this.codesService.validateCode(data.code);

        codeEntity.isUsed = true;
        codeEntity.usedAt = new Date();
        await this.codesService.save(codeEntity);

        const client = this.clientsRepository.create({
            ...data,
            codeEntity,
        });

        const imageUrl = this.confirmationImageService.generate(data);
        client.confirmationImageUrl = imageUrl;
        const savedClient = await this.clientsRepository.save(client);

        return savedClient;


    }

    async findAll(page:number=1, limit:number= 10){
        const [clients, total]= await this.clientsRepository.findAndCount({
        relations: ['codeEntity', 'codeEntity.gift'],
            skip: (page -1) *limit,
            take: limit,
            order:{createdAt: 'DESC'},
        })

        return {
            data: clients,
            total,
            page,
            limit,
            totalPages: Math.ceil(total/limit),
        }
    }

    async findById(id:string):Promise<Client>{
        const client = await  this.clientsRepository.findOne({
            where: {id},
            relations: ['codeEntity', 'codeEntity.gift'],
        })
        if(!client) throw new BadRequestException("Klijent nije pronađen.");
        return client
    }
}
