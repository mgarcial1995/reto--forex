import { HttpService } from '@nestjs/axios';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { AxiosRequestConfig } from 'axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CommonHttpService {
  constructor(private readonly httpService: HttpService) {}

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response$ = this.httpService.get<T>(url, config);
      const { data } = await firstValueFrom(response$);
      return data;
    } catch (error) {
      throw new HttpException(
        `HTTP GET request failed ${error}`,
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}
