import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('chat')
export class ChatController {
    constructor(
        private readonly chatService: ChatService,
    ) {}

    @UseGuards(AuthGuard('jwt'))
    @Post()
    async send(@Req() Req, @Body() dto: { message: string }) {
        const user = Req.user;
        return this.chatService.chat(user, dto.message);
    }
}