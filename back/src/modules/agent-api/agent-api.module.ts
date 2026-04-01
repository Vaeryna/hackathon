import {Module} from '@nestjs/common';
import {AgentApiService} from './agent-api.service';

@Module({
    controllers: [],
    providers: [AgentApiService],
})
export class AgentApiModule {
}
