import {BadRequestException, Injectable, UnauthorizedException} from '@nestjs/common';
import {UsersService} from "../models/users/users.service";
import {JwtService} from "@nestjs/jwt";
import {
    INVALID_MFA_CODE_ERROR,
    INVALID_PASSWORD_ERROR, MFA_CODE_CONFIG_ERROR, MFA_CODE_SUCCESSES,
    PASSWORD_CHANGED_SUCCESS,
    PASSWORD_LENGTH_ERROR,
    USER_NOT_FOUND_ERROR
} from "./auth.interface";
import * as bcrypt from 'bcrypt';
import {OnboardingStep} from "../models/users/entities/user.entity";
import * as speakeasy from 'speakeasy';
import * as qrcode from 'qrcode';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) {}

    async signIn(email:string, password:string, ip?:string) {
        const user = await this.usersService.findOne(email);

        if (!user || user.isBlocked) {
            throw new UnauthorizedException(USER_NOT_FOUND_ERROR);
        }

        const isPassValid = await bcrypt.compare(password, user.password);
        if (!isPassValid) {
            throw new UnauthorizedException(INVALID_PASSWORD_ERROR);
        }

        user.lastLoginAt = new Date();
        user.lastLoginIp = ip || null;
        await this.usersService.save(user);

        const payload = { sub: user.id, email: user.email, role: user.role };
        const access_token = await this.jwtService.signAsync(payload);

        return {
            access_token,
            onboardingStep: user.onboardingStep
        }
    }

    async changePassword(userId: string, newPassword: string) {
        if (newPassword.length <8){
            throw new BadRequestException(PASSWORD_LENGTH_ERROR);
        }

        const user = await this.usersService.findById(userId);
        user.password = await bcrypt.hash(newPassword, 12);
        user.isPasswordChanged = true;
        user.onboardingStep = OnboardingStep.MFA;
        await this.usersService.save(user);
        return{PASSWORD_CHANGED_SUCCESS}
    }

    async setupMfa(userId: string) {
        const user = await this.usersService.findById(userId);

        const secret = speakeasy.generateSecret({
            name: `ColaNg (${user.email})`,
        });

        user.mfaTempSecret = secret.base32;
        await this.usersService.save(user);
        const qrCodeUrl = await qrcode.toDataURL(secret.otpauth_url!);
        return { qrCode: qrCodeUrl };
    }

    async verifyMfa(userId: string, token: string) {
        const user = await this.usersService.findById(userId);
        if (!user.mfaTempSecret) {
            throw new BadRequestException(MFA_CODE_CONFIG_ERROR);
        }
        const isValid = speakeasy.totp.verify({
            secret: user.mfaTempSecret,
            encoding: 'base32',
            token,
        });

        if (!isValid) {
            throw new UnauthorizedException(INVALID_MFA_CODE_ERROR);
        }

        user.mfaSecret = user.mfaTempSecret;
        user.mfaTempSecret = null;
        user.isMfaEnabled = true;
        user.onboardingStep = OnboardingStep.DONE;
        await this.usersService.save(user);
        return { message: MFA_CODE_SUCCESSES };
    }

    async MfaVerification (userId: string, token: string) {
        const user = await this.usersService.findById(userId);

        if (!user.mfaSecret) {
            throw new BadRequestException('MFA nije podešen.');
        }

        const isValid = speakeasy.totp.verify({
            secret: user.mfaSecret,
            encoding: 'base32',
            token,
            window: 1,
        });

        if (!isValid) {
            throw new UnauthorizedException('Neispravan MFA kod.');
        }

        return { message: 'Verifikacija uspješna.' };
    }
}