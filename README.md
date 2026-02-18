# Recicla Entulhos

Projeto fullstack para gerenciamento de caçambas e locações.

## Estrutura
- `frontend`: NextJS (React)
- `frontend`: TailwindCSS para estilos
- `backend`: NestJS + Prisma + Postgres

## Requisitos
- Node.js 18+
- npm 9+
- Postgres 13+ (ou Docker)

## Variáveis de ambiente
Backend (`backend/.env`):
- `DATABASE_URL` (ex.: `postgresql://postgres:postgres@localhost:5432/recicla_entulhos?schema=public`)
- `PORT` (padrão: `3001`)
- `FRONTEND_URL` (padrão: `http://localhost:3000`)

Frontend (`frontend/.env`):
- `NEXT_PUBLIC_API_URL` (padrão: `http://localhost:3001`)

## Banco de dados (Postgres)
- Nome do banco esperado: `recicla_entulhos` (mesmo nome usado no `docker-compose.yml`).
- Usuário e senha padrão: `postgres` / `postgres` (ajuste se necessário).
- Se criar o banco manualmente, garanta que o nome seja exatamente `recicla_entulhos` ou atualize a `DATABASE_URL`.
- Para Docker, a `DATABASE_URL` deve apontar para o host `postgres` (serviço do compose).

## Como usar os `.env.example`
Copie os arquivos de exemplo e edite os valores conforme seu ambiente.

PowerShell:
```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Bash:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

## Backend
1. Configure o arquivo `.env` baseado em `backend/.env.example`.
2. Instale dependências:
   - `cd backend`
   - `npm install`
3. Gere o client e crie as tabelas:
   - `npx prisma generate`
   - `npx prisma db push`
4. Rode a API:
   - `npm run start:dev`
5. Swagger: `http://localhost:3001/docs`

## Frontend
1. Configure o arquivo `.env` baseado em `frontend/.env.example`.
2. Instale dependências:
   - `cd frontend`
   - `npm install`
3. Rode o app:
   - `npm run dev`

## Docker (Postgres + API + Frontend)
- `docker-compose up --build -d`

A API sobe em `http://localhost:3001`.
O frontend sobe em `http://localhost:3000`.

## Endpoints principais
- `GET /cacambas` (filtros: `numeroSerie`, `status` — `DISPONIVEL`, `ALUGADA`, `ENCERRADO`, `VENCIDO`)
- `POST /cacambas`
- `GET /cacambas/:id`
- `PUT /cacambas/:id`
- `DELETE /cacambas/:id`
- `POST /cacambas/:id/locacoes` (alugar)
- `GET /cacambas/:id/locacoes` (histórico)
- `PATCH /cacambas/locacoes/:locacaoId/encerrar` (finalizar locação)

## Observações
- A consulta de CEP usa a API pública ViaCEP e é automática na tela de aluguel.
- Ao alugar, informe `diasLocacao` para calcular a data prevista de devolução (usada no filtro "Vencido").
- A exclusão de caçambas remove também as locações vinculadas.

