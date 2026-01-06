import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ForexModule } from './modules/forex/forex.module';

@Module({
  imports: [ForexModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
