import { AgentApiService } from '@modules/agent-api/agent-api.service';
import { Module } from '@nestjs/common';

@Module({
  controllers: [],
  providers: [AgentApiService],
  exports: [AgentApiService],
})
export class AgentApiModule {}
