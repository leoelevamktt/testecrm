# Twenty WhatsApp Inbox Fork (MVP base)

## O que está incluído
- Arquitetura modular para inbox WhatsApp dentro do CRM.
- Módulo backend WhatsApp com contratos, serviços e provider abstraction.
- Componentes frontend base para inbox de 3 colunas.
- Docker Compose inicial com CRM, adapter, Postgres, Redis e WAHA.

## Setup local
1. Copie variáveis de ambiente:
   ```bash
   cp infra/.env.example infra/.env
   ```
2. Suba os containers:
   ```bash
   docker compose --env-file infra/.env -f infra/docker-compose.yml up -d
   ```
3. Rode migrações (quando integrar com ORM do Twenty):
   ```bash
   # exemplo
   npm run migration:run
   ```

## Endpoints iniciais (contrato)
- `POST /api/whatsapp/webhooks/waha`
- `GET /api/whatsapp/threads`
- `GET /api/whatsapp/threads/:id`
- `POST /api/whatsapp/threads/:id/messages`
- `PATCH /api/whatsapp/threads/:id/assign`
- `PATCH /api/whatsapp/threads/:id/stage`

## Seed opcional (futuro)
Criar script para popular:
- conta WhatsApp conectada de teste
- 5 threads simuladas
- mensagens inbound/outbound e notas/tarefas
