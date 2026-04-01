import { Module } from '@nestjs/common';
import { TextFormattingService } from './text-formatting.service';

@Module({
  controllers: [],
  providers: [TextFormattingService],
  exports: [TextFormattingService],
})
export class TextFormattingModule {}
