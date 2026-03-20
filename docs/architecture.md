# WhatsApp Inbox CRM Architecture (Twenty Fork + WAHA)

## Etapa 1 — Arquitetura completa

### Visão geral
A solução estende o Twenty CRM com um módulo nativo de conversas WhatsApp, mantendo o core do Twenty preservado e introduzindo uma camada adapter desacoplada de provider.

### Diagrama textual
```text
[WAHA Container]
  ├─ Session lifecycle (QR, status)
  ├─ Incoming message/status events
  └─ Send message endpoint
          │
          ▼
[whatsapp-adapter (Node.js/TS)]
  ├─ WahaProvider (provider implementation)
  ├─ Webhook ingress + validation + idempotency
  ├─ Lead/Thread sync orchestrator
  ├─ Outbound queue producer (BullMQ)
  └─ CRM API integration layer
          │
          ▼
[Twenty CRM Backend]
  ├─ whatsapp module (threads/messages/sessions/webhooks)
  ├─ inbox module (queries + filters + pagination)
  ├─ person/opportunity/task/note integration
  ├─ timeline/commercial activity projection
  └─ REST API + websocket events
          │
          ▼
[PostgreSQL]  [Redis]
  ├─ whatsapp_* tables   ├─ BullMQ queues
  ├─ core CRM entities   └─ cache, dedupe keys, locks
  └─ audit/raw payloads
          │
          ▼
[Twenty Frontend (React/TS)]
  ├─ WhatsApp Inbox page (3 colunas)
  ├─ ConversationView + MessageComposer
  ├─ LeadSidebar + ações comerciais rápidas
  └─ Realtime updates (SSE/websocket/polling fallback)
```

## Etapa 2 — Modelagem de dados

### Tabelas novas

#### `whatsapp_accounts`
- `id` (uuid pk)
- `name` (varchar)
- `provider` (varchar, default `waha`)
- `session_id` (varchar unique)
- `status` (varchar: disconnected|pairing|connected|error)
- `phone_number` (varchar nullable)
- `is_active` (boolean)
- `last_sync_at` (timestamptz nullable)
- `created_at`, `updated_at` (timestamptz)

#### `whatsapp_threads`
- `id` (uuid pk)
- `whatsapp_account_id` (uuid fk -> whatsapp_accounts)
- `person_id` (uuid fk -> person)
- `company_id` (uuid fk -> company nullable)
- `opportunity_id` (uuid fk -> opportunity nullable)
- `chat_id` (varchar indexed)
- `phone_e164` (varchar indexed)
- `display_name` (varchar nullable)
- `last_message_at` (timestamptz indexed)
- `last_message_preview` (varchar(500) nullable)
- `unread_count` (int default 0)
- `assigned_user_id` (uuid fk -> user nullable)
- `status` (varchar: open|archived|closed)
- `source` (varchar default `whatsapp`)
- `created_at`, `updated_at`
- unique (`whatsapp_account_id`, `chat_id`)

#### `whatsapp_messages`
- `id` (uuid pk)
- `thread_id` (uuid fk -> whatsapp_threads indexed)
- `external_message_id` (varchar indexed)
- `direction` (varchar: inbound|outbound)
- `type` (varchar: text|image|audio|video|document|system)
- `body` (text nullable)
- `media_url` (text nullable)
- `mime_type` (varchar nullable)
- `status` (varchar: pending|sent|delivered|read|failed)
- `sent_at`, `delivered_at`, `read_at`, `failed_at` (timestamptz nullable)
- `error_message` (text nullable)
- `raw_payload` (jsonb)
- `created_at`, `updated_at`
- unique (`thread_id`, `external_message_id`)

#### `whatsapp_contact_links`
- `id` (uuid pk)
- `person_id` (uuid fk -> person)
- `phone_e164` (varchar indexed)
- `wa_contact_id` (varchar nullable)
- `wa_chat_id` (varchar indexed)
- `created_at`, `updated_at`
- unique (`person_id`, `phone_e164`)

### Justificativas
- deduplicação por `phone_e164` evita múltiplos leads para o mesmo número.
- continuidade de conversa garantida por unique `account + chat_id`.
- auditoria e troubleshooting via `raw_payload`.
- separação account/thread/message permite evolução para multi-sessão.

## Etapa 3 — Estrutura de pastas

```text
backend/
  src/
    common/
      logger/
      types/
    modules/
      whatsapp/
        controllers/
        dto/
        entities/
        providers/
          waha/
        queues/
        services/
        types/
        webhooks/
      inbox/
frontend/
  src/
    modules/
      whatsapp-inbox/
        api/
        components/
        hooks/
        pages/
        types/
infra/
  docker-compose.yml
  .env.example
docs/
  architecture.md
  execution-plan.md
```

## Etapa 8 — Evolução do MVP para full
1. MVP: ingestão inbound, criação de lead, thread list/view, outbound texto, notas/tarefas e ownership.
2. V1: mídia, status delivery/read robusto, distribuição automática inicial.
3. V2: SLA/analytics operacional, campanhas, regras automáticas.
4. V3: multi-provider, roteamento inteligente, IA assistiva.
