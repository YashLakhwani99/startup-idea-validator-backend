import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { TogetherAIModule } from './togetherai/togetherai.module';
import { ChatModule } from './chat/chat.module';
import { ChatMessage } from './chat/chat.entity';
import { User } from './user/user.entity';
import { IdeaModule } from './idea/idea.module';
import { Idea } from './idea/idea.entity';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      autoLoadEntities: true,
      synchronize: true,
    }),
    TypeOrmModule.forFeature([ChatMessage, User, Idea]),
    AuthModule,
    UserModule,
    TogetherAIModule,
    ChatModule,
    IdeaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}