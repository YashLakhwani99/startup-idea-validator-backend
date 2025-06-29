import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
    constructor(@InjectRepository(User) private userRepository: Repository<User>) {}

    async findByEmail(email: string) {
        return await this.userRepository.findOne({ where: { email } });
    }

    async createUser(email: string, password: string, name: string) {
        const passwordHash = await bcrypt.hash(password, 10);
        const user = this.userRepository.create({ email, passwordHash, name });
        return await this.userRepository.save(user);
    }
}
