import { Module } from '@nestjs/common';
import { IdeaController } from './idea.controller';
import { IdeaService } from './idea.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Idea } from './idea.entity';
import { TogetherAIModule } from 'src/togetherai/togetherai.module';

@Module({
  imports: [TypeOrmModule.forFeature([Idea]), TogetherAIModule],
  controllers: [IdeaController],
  providers: [IdeaService]
})
export class IdeaModule {}
