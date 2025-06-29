import { Module } from '@nestjs/common';
import { TogetherAIService } from './togetherai.service';
import { TogetherAIController } from './togetherai.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  providers: [TogetherAIService],
  controllers: [TogetherAIController],
  exports: [TogetherAIService],
})
export class TogetherAIModule {}
