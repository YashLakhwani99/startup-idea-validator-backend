import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatMessage } from './chat.entity';
import { TogetherAIService } from 'src/togetherai/togetherai.service';
import { User } from 'src/user/user.entity';
import { Idea } from 'src/idea/idea.entity';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatMessage)
    private chatRepository: Repository<ChatMessage>,
    private togetherAiService: TogetherAIService,
    @InjectRepository(Idea)
    private ideaRepository: Repository<Idea>,
  ) {}

  async chat(user: User, message: string) {
    await this.chatRepository.save({
      user: { id: user.id },
      role: 'user',
      message: message,
    });

    // Fetch the latest idea for context
    const latestIdea = await this.ideaRepository.findOne({
      where: { user: { id: user.id } },
      order: { createdAt: 'DESC' },
    });

    const context = latestIdea
      ? `The user's current startup idea is: "${latestIdea.title}" - ${latestIdea.description}`
      : 'The user has not submitted any startup idea yet.';

    const reply = await this.togetherAiService.chatWithContext(user, message, context) ?? '';
    await this.chatRepository.save({
      user: { id: user.id },
      role: 'assistant',
      message: reply,
    });

    return reply;
  }
}