import {Body, Controller, Get, Param, Post, Query} from '@nestjs/common';
import {CodesService} from "./codes.service";

@Controller('codes')
export class CodesController {
    constructor(private readonly codesService: CodesService) {}

    @Get()
    findAll(
        @Query('page') page: number,
        @Query('limit') limit: number= 10,
    ){
        return this.codesService.findAll(page, limit);
    }

    @Get('validate/:code')
    validateCode(@Param('code') code: string) {
        return this.codesService.validateCode(code)
    }

    @Post('import')
    importCodes(@Body() body:{giftId: string, codes: string[]}){
        return this.codesService.importCodes(body.giftId, body.codes);
    }
}
