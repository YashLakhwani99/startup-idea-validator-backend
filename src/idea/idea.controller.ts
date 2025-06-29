import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { IdeaService } from './idea.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('idea')
export class IdeaController {
    constructor(private readonly ideaService: IdeaService) {}

    @UseGuards(AuthGuard('jwt'))
    @Post('submit')
    async submitIdea(@Req() req, @Body() dto: { title: string; description: string }) {
        const user = req.user;
        return this.ideaService.submitIdea(user, dto.title, dto.description);
    }
}
