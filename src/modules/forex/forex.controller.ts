import { Controller, Get, Query } from '@nestjs/common';
import { ForexService } from './forex.service';

@Controller('forex')
export class ForexController {
  constructor(private readonly forexService: ForexService) {}

  @Get('latest')
  async getLatestRates(
    @Query('base') base: string,
    @Query('symbols') symbols: string,
  ) {
    return await this.forexService.getLatestRates(base, symbols);
  }

  @Get('historial')
  async getHistorial(
    @Query('date') date: Date,
    @Query('base') base: string,
    @Query('symbols') symbols: string,
  ) {
    return await this.forexService.getHistorial(date, base, symbols);
  }
}
