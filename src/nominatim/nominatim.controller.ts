import { Controller, Get, Query } from '@nestjs/common';
import { NominatimService } from './nominatim.service';

@Controller('location')
export class NominatimController {
    constructor(private readonly nominatimService: NominatimService) { }

    @Get('search')
    async search(@Query('q') query: string) {
        return this.nominatimService.searchCity(query);
    }

    @Get('reverse')
    async reverse(@Query('lat') lat: string, @Query('lon') lon: string) {
        return this.nominatimService.reverse(parseFloat(lat), parseFloat(lon));
    }
}
