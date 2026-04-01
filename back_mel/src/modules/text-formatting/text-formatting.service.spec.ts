import { Test, TestingModule } from '@nestjs/testing';
import { TextFormattingService } from './text-formatting.service';

describe('TextFormattingService', () => {
  let service: TextFormattingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TextFormattingService],
    }).compile();

    service = module.get<TextFormattingService>(TextFormattingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
