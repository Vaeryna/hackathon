import {Injectable} from '@nestjs/common';
import {TextFormattingService} from "@modules/text-formatting/text-formatting.service";
import {AgentApiService} from "@modules/agent-api/agent-api.service";
import {TextFormattingDto} from "@modules/text-formatting/dto/text-formatting.dto";

@Injectable()
export class AppService {

    constructor(private readonly textFormattingService: TextFormattingService, private readonly aiAgent: AgentApiService) {
    }

    getHello(): string {
        return 'Hello World!';
    }

    analyseTOS(textFormattingDto: TextFormattingDto) {
        const body = this.textFormattingService.toPlainText(textFormattingDto.text);
        return this.aiAgent.analyze(body)

    }
}
