import {Body, Controller, Get, Param, Post, Query, UseGuards} from '@nestjs/common';
import {ClientsService} from "./clients.service";
import {AuthGuard} from "../../auth/guards/auth.guard";

@Controller('clients')
export class ClientsController {
    constructor(private readonly clientsService: ClientsService){}


    @Post()
    create(@Body() body:{
        fullName: string;
        phone: string;
        documentNumber: string;
        city: string;
        address: string;
        postalCode: string;
        code: string;
        termsAcceptedAt: Date;
        dataConfirmedAt: Date;
    }){
        return this.clientsService.create(body)
    }

    @UseGuards(AuthGuard)
    @Get()
    findAll(@Query('page') page: number = 1, @Query('limit') limit: number = 10) {
        return this.clientsService.findAll(Number(page), Number(limit));
    }

    @UseGuards(AuthGuard)
    @Get(':id')
    findById(@Param('id') id: string) {
        return this.clientsService.findById(id);
    }
}
