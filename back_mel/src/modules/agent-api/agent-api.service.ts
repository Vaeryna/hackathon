import {Injectable} from '@nestjs/common';
import {ChatAnthropic} from "@langchain/anthropic";
import {systemPrompt} from "@modules/agent-api/prompts/prompt";


@Injectable()
export class AgentApiService {
    private model: ChatAnthropic;

    constructor() {
        this.model = new ChatAnthropic({model: "claude-sonnet-4-6", apiKey: process.env.ANTHROPIC_API_KEY})
    }

    async analyze(text: string) {
        const response = await this.model.invoke([
            {role: "system", content: systemPrompt}, {role: "user", content: text}
        ])

        return response.content
    }


}