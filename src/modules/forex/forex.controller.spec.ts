import { Test, TestingModule } from '@nestjs/testing';
import { ForexController } from './forex.controller';

describe('ForexController', () => {
  let controller: ForexController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ForexController],
    }).compile();

    controller = module.get<ForexController>(ForexController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
