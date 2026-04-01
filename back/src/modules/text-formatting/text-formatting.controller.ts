import {Body, Controller, Post} from '@nestjs/common';
import {TextFormattingService} from './text-formatting.service';
import {TextFormattingDto} from './dto/text-formatting.dto';

@Controller('text-formatting')
export class TextFormattingController {
    constructor(private readonly textFormattingService: TextFormattingService) {
    }

    @Post()
    format(@Body() textFormattingDto: TextFormattingDto) {
        const cleanedText = textFormattingDto.text.replace(/[\x00-\x1F\x7F]/g, '');
        return this.textFormattingService.toPlainText(cleanedText);
    }
}
