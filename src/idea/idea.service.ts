import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Idea } from './idea.entity';
import { TogetherAIService } from 'src/togetherai/togetherai.service';
import { User } from 'src/user/user.entity';

@Injectable()
export class IdeaService {
  constructor(
    @InjectRepository(Idea) private ideaRepo: Repository<Idea>,
    private togetherAiService: TogetherAIService,
  ) {}

  async submitIdea(user: User, title: string, description: string) {
    let validationSummary =
      await this.togetherAiService.validateIdea(description);
    
    if (validationSummary === undefined || validationSummary === null) {
      validationSummary = '';
    }
    
    const idea = this.ideaRepo.create({
      title,
      description,
      user: { id: user.id },
      validationSummary,
    });
    return this.ideaRepo.save(idea);
  }
}
