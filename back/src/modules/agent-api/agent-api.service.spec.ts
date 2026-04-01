import { Test, TestingModule } from '@nestjs/testing';
import { AgentApiService } from './agent-api.service';

describe('AgentApiService', () => {
  let service: AgentApiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AgentApiService],
    }).compile();

    service = module.get<AgentApiService>(AgentApiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
