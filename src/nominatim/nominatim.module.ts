import { Module } from '@nestjs/common';
import { NominatimController } from './nominatim.controller';
import { NominatimService } from './nominatim.service';

@Module({
  controllers: [NominatimController],
  providers: [NominatimService],
  exports: [NominatimService],
})
export class NominatimModule { }
