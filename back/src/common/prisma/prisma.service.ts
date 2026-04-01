import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { prisma } from '../../../prisma/prisma';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  readonly user: PrismaClient['user'] = prisma.user;

  async onModuleInit() {
    await prisma.$connect();
  }

  async onModuleDestroy() {
    await prisma.$disconnect();
  }
}
