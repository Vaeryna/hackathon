import {Body, Controller, Get, Post} from '@nestjs/common';
import {AppService} from './app.service';
import {AgentApiService} from "@modules/agent-api/agent-api.service";

@Controller()
export class AppController {
    constructor(private readonly appService: AppService, private readonly agentApi: AgentApiService) {
    }


    @Get("/hello")
    getHello(): string {
        return this.appService.getHello();
    }

    @Post()
    analyze(@Body("text") text: string) {
        return this.agentApi.analyze(text)
    }


}