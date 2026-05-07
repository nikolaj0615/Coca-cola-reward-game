import {Body, Controller, Delete, Get, Param, Patch, Post, UseGuards} from "@nestjs/common";
import {RolesGuard} from "../../auth/guards/roles.guard";
import {Roles} from "../../auth/decorators/roles.decorator";
import {userRole} from "./entities/user.entity";
import {UsersService} from "./users.service";
import * as bcrypt from 'bcrypt';
import {AuthGuard} from "../../auth/guards/auth.guard";


@UseGuards(AuthGuard, RolesGuard)
@Roles(userRole.ADMINISTRATOR)
@Controller("users")

export class UsersController {
    constructor(private usersService: UsersService) {
    }

    @Get()
    async findAll() {
        return this.usersService.findAll();
    }

    @Post()
    async create(@Body() body: { email: string; name: string; password: string; role: userRole }) {
        const hashedPassword = await bcrypt.hash(body.password, 10);
        return this.usersService.create({
            name:body.name,
            email: body.email,
            password: hashedPassword,
            role: body.role
        });
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() body: Partial<{ email: string; role: userRole; isBlocked: boolean }>) {
        return this.usersService.update(id, body);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.usersService.delete(id);

    }

    @Post(':id/reset-mfa')
    resetMfa(@Param('id') id: string) {
        return this.usersService.resetMfa(id);
    }
}