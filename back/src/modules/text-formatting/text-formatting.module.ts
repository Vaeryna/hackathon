import {Module} from '@nestjs/common';
import {TextFormattingService} from './text-formatting.service';
import {TextFormattingController} from './text-formatting.controller';

@Module({
    controllers: [TextFormattingController],
    providers: [TextFormattingService],
})
export class TextFormattingModule {

}
