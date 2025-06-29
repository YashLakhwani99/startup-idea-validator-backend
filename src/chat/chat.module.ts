import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatMessage } from './chat.entity';
import { TogetherAIModule } from 'src/togetherai/togetherai.module';
import { Idea } from 'src/idea/idea.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ChatMessage, Idea]), TogetherAIModule],
  providers: [ChatService],
  controllers: [ChatController],
})
export class ChatModule {}
