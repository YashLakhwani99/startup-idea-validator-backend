import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import Together from 'together-ai';

@Injectable()
export class TogetherAIService {
    private togetherAi: Together;

    constructor(private configService: ConfigService) {
        this.togetherAi = new Together({
            apiKey: this.configService.get<string>('TOGETHER_API_KEY'),
        });
    }

    async validateIdea(description: string) {
        const prompt = description;

        const response = await this.togetherAi.chat.completions.create({
            model: 'deepseek-ai/DeepSeek-R1-Distill-Llama-70B-free',
            messages: [
                { role: 'system', content: "You are an expert startup advisor. Analyze the following startup idea and provide feedback on its viability, potential market, and any improvements that can be made. Address the user directly as 'you' in your feedback." },
                { role: 'user', content: prompt },
            ],
        });

        const content = response.choices[0].message?.content ?? '';
        const cleanedContent = content.replace(/<think>[\s\S]*?<\/think>\s*/g, '');

        return cleanedContent;
    }

    async chat(user: any, message: string) {
        const prompt = message;
        const response = await this.togetherAi.chat.completions.create({
            model: 'deepseek-ai/DeepSeek-R1-Distill-Llama-70B-free',
            messages: [
                { role: 'system', content: 'You are a startup advisor. The user will describe their idea. Give advice and suggestions, referring to the user as "you".' },
                { role: 'user', content: prompt },
            ],
        });

        const content = response.choices[0].message?.content ?? '';  
        const cleanedContent = content.replace(/<think>[\s\S]*?<\/think>\s*/g, '');      

        return cleanedContent;
    }

    async chatWithContext(user: any, message: string, context: string) {
    const response = await this.togetherAi.chat.completions.create({
        model: 'deepseek-ai/DeepSeek-R1-Distill-Llama-70B-free',
        messages: [
            { role: 'system', content: `You are a startup advisor. Here is the user's startup context: ${context} Give advice and suggestions, always addressing the user as "you". Do not use "I" or refer to yourself; only refer to the user.` },
            { role: 'user', content: message },
        ],
    });

    const content = response.choices[0].message?.content ?? '';
    const cleanedContent = content.replace(/<think>[\s\S]*?<\/think>\s*/g, '');
    return cleanedContent.trim();
}
}
