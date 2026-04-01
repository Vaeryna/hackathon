import { Test, TestingModule } from '@nestjs/testing';
import { TextFormattingController } from './text-formatting.controller';
import { TextFormattingService } from './text-formatting.service';

describe('TextFormattingController', () => {
  let controller: TextFormattingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TextFormattingController],
      providers: [TextFormattingService],
    }).compile();

    controller = module.get<TextFormattingController>(TextFormattingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
