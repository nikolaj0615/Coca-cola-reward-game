import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {OnboardingStep, User} from "./entities/user.entity";
import {USER_NOT_FOUND_ERROR} from "../../auth/auth.interface";
import {SafeUser} from "../../interfaces/user.interface";
import {paginate} from "../../config/pagination.config";

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) {}

    async findAll(page: number =1, limit: number =10) {
        const [users, total] = await this.usersRepository.findAndCount({
            skip: (page -1)* limit,
            take: limit,
        });
        const safeUsers = users.map(({password, mfaSecret, mfaTempSecret, ...user}) => user)
        return paginate(safeUsers, total, page, limit)
    }

    async create(data: Partial<User>): Promise<SafeUser> {
        const user = this.usersRepository.create(data);
        const saved = await this.usersRepository.save(user);
        const { password, mfaSecret, mfaTempSecret, ...result } = saved;
        return result;
    }

    async delete( id: string) {
        await this.usersRepository.delete(id);
    }

    async update(id: string, data: Partial<User>) {
        await this.usersRepository.update(id, data);
        const user= await this.findById(id)
        const {password, mfaSecret, mfaTempSecret, ...result} = user;
        return result
    }

    async findOne(email: string) {
        const user = await this.usersRepository.findOne({ where: { email } });
        if (!user) {
            throw new Error(USER_NOT_FOUND_ERROR);
        }
        return user;
    }

    async findById(id: string) {
        const user = await this.usersRepository.findOne({ where: { id } });
        if (!user) {
            throw new Error(USER_NOT_FOUND_ERROR);
        }
        return user;
    }

    async resetMfa(id: string): Promise<SafeUser> {
        const user = await this.findById(id);
        user.mfaSecret = null;
        user.mfaTempSecret = null;
        user.isMfaEnabled = false;
        user.onboardingStep = OnboardingStep.MFA;
        const saved = await this.usersRepository.save(user);
        const { password, mfaSecret, mfaTempSecret, ...result } = saved;
        return result;
    }

    async save(user: User){
        return this.usersRepository.save(user);
    }

}