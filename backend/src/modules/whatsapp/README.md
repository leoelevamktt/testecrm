# WhatsApp Module (MVP)

## Endpoints propostos
- `POST /api/whatsapp/webhooks/waha`
- `GET /api/whatsapp/threads`
- `GET /api/whatsapp/threads/:id`
- `POST /api/whatsapp/threads/:id/messages`
- `PATCH /api/whatsapp/threads/:id/assign`
- `PATCH /api/whatsapp/threads/:id/stage`
- `POST /api/whatsapp/threads/:id/notes`
- `POST /api/whatsapp/threads/:id/tasks`

## Filas BullMQ
- `whatsapp:webhook-processing`
- `whatsapp:outbound`
- `whatsapp:outbound-retry`
- `whatsapp:status-sync`

## Regras essenciais
- idempotência por `externalMessageId`
- deduplicação por `phoneE164`
- persistência de payload bruto para auditoria
