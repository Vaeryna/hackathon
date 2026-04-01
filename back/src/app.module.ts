import {PrismaModule} from '@common/prisma/prisma.module';
import {AuthModule} from '@modules/auth/auth.module';
import {TextFormattingModule} from '@modules/text-formatting/text-formatting.module';
import {TextFormattingService} from '@modules/text-formatting/text-formatting.service';
import {UsersModule} from '@modules/users/users.module';
import {Module} from '@nestjs/common';
import {AppController} from './app.controller';
import {AppService} from './app.service';
import {AgentApiService} from "@modules/agent-api/agent-api.service";
import {AgentApiModule} from "@modules/agent-api/agent-api.module";

@Module({
    imports: [TextFormattingModule, AuthModule, UsersModule, PrismaModule, AgentApiModule],
    controllers: [AppController],
    providers: [AppService, TextFormattingService, AgentApiService],
})
export class AppModule {
}
