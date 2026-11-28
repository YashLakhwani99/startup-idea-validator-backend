# Startup Idea Validator: Backend

NestJS + TypeScript API behind the Startup Idea Validator. Users sign up, submit a startup idea and chat with an LLM that critiques it. Every idea and conversation is stored so users can come back to it.

Frontend: [startup-idea-validator-frontend](https://github.com/YashLakhwani99/startup-idea-validator-frontend)

## Features
- **Auth:** sign-up and login with bcrypt-hashed passwords and JWT (Passport strategy)
- **Ideas:** create and fetch startup ideas per user
- **Chat:** conversation history stored per idea
- **LLM analysis:** idea feedback generated through Together AI (OpenAI-compatible SDK)
- **API docs:** Swagger UI generated from the NestJS controllers

## Tech stack
NestJS · TypeScript · PostgreSQL · TypeORM · Passport JWT · Together AI · Swagger · Docker Compose

## Modules
| Module | Purpose |
|---|---|
| `auth` | Login, JWT issuing and validation |
| `user` | User entity and lookup |
| `idea` | Startup ideas owned by a user |
| `chat` | Messages for each idea |
| `togetherai` | Calls the LLM and returns the analysis |

## Run locally
```bash
npm install
docker compose up -d      # PostgreSQL
npm run start:dev
```
Set your database connection, JWT secret and Together AI key in a `.env` file before starting.
