import { PrismaModule } from '@common/prisma/prisma.module';
import { AuthModule } from '@modules/auth/auth.module';
import { ReportModule } from '@modules/report/report.module';
import { UsersModule } from '@modules/users/users.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [AuthModule, UsersModule, PrismaModule, ReportModule],
})
export class AppModule {}
