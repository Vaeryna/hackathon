import { AgentApiModule } from '@modules/agent-api/agent-api.module';
import { TextFormattingModule } from '@modules/text-formatting/text-formatting.module';
import { Module } from '@nestjs/common';
import { ReportController } from './report.controller';
import { ReportService } from './report.service';

@Module({
  imports: [AgentApiModule, TextFormattingModule],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}
