import { Module } from '@nestjs/common';
import { CacambasModule } from './cacambas/cacambas.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, CacambasModule]
})
export class AppModule {}
