import {Body, Controller, HttpCode, HttpStatus, Post, Req, Request, UseGuards} from '@nestjs/common';
import {AuthService} from "./auth.service";
import {AuthGuard} from "./guards/auth.guard";


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @HttpCode(HttpStatus.OK)
    @Post('login')
    signIn(@Body() body:{email: string, password: string}, @Req() req ){
        return this.authService.signIn(body.email, body.password, req.ip);
    }

    @UseGuards(AuthGuard)
    @Post('change-password')
    changePassword(@Request() req, @Body() body:{newPassword: string}){
        return this.authService.changePassword(req.user.sub, body.newPassword);
    }

    @UseGuards(AuthGuard)
    @Post('setup-mfa')
    setupMfa(@Request() req){
        return this.authService.setupMfa(req.user.sub);
    }

    @UseGuards(AuthGuard)
    @Post('verify-mfa')
    verifyMfa(@Request() req, @Body() body:{token: string}){
        return this.authService.verifyMfa(req.user.sub, body.token)
    }

    @UseGuards(AuthGuard)
    @Post('verify-mfa-code')
    verifyMfaCode(@Request() req, @Body() body: { token: string }) {
        return this.authService.MfaVerification(req.user.sub, body.token);
    }

}
