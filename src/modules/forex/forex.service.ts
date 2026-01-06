import { Injectable } from '@nestjs/common';
import {
  ForexHistoricalResponse,
  ForexLatestResponse,
} from './interfaces/forex.interface';
import axios from 'axios';

@Injectable()
export class ForexService {
  private readonly baseUrl: string =
    process.env.BASE_URL || 'https://api.frankfurter.dev/v1/';

  constructor() {}

  async getLatestRates(
    base: string,
    symbols: string,
  ): Promise<ForexLatestResponse> {
    const response = await axios.get<ForexLatestResponse>(
      `${this.baseUrl}latest?from=${base}&to=${symbols}`,
    );
    return response.data;
  }

  async getHistorial(
    date: Date,
    base: string,
    symbols: string,
  ): Promise<ForexHistoricalResponse> {
    const response = await axios.get<ForexHistoricalResponse>(
      `${this.baseUrl}?${String(date)}base=${base}&symbols=${symbols}`,
    );
    return response.data;
  }
}
