import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  public isConnected = false;

  async onModuleInit() {
    try {
      await Promise.race([
        this.$connect(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('DB connect timeout')), 4000)),
      ]);
      this.isConnected = true;
      console.log('[Prisma] Database connected successfully.');
    } catch (err: any) {
      this.isConnected = false;
      console.warn('[Prisma] PostgreSQL database not reached within 4s. Running in fast workspace store mode.');
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
