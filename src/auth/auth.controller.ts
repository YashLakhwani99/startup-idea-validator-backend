import { Body, Controller, Post, UnauthorizedException, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('login')
    async login(@Body() dto: { email: string; password: string }) {
        const user = await this.authService.validateUser(dto.email, dto.password);
        if (!user) {
            throw new UnauthorizedException();
        }
        return this.authService.login(user);
    }

    @Post('register')
    async register(@Body() dto: { email: string; password: string, name: string }) {
        const user = await this.authService.register(dto.email, dto.password, dto.name);
        if (!user) {
            throw new UnauthorizedException('User already exists');
        }
        return user;
    }
}
