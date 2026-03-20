# Plano de execução por etapas

## Etapa 4 — Backend inicial
1. Criar entidades + migrações (`whatsapp_accounts`, `whatsapp_threads`, `whatsapp_messages`, `whatsapp_contact_links`).
2. Expor endpoints REST do módulo WhatsApp.
3. Implementar serviços de sincronização de lead/thread/message.
4. Integrar BullMQ para envio outbound e retry com backoff exponencial.
5. Registrar eventos em timeline comercial.

## Etapa 5 — Frontend inicial
1. Criar página `WhatsAppInboxPage` com layout de 3 colunas.
2. Implementar listagem de conversas com filtros, busca e ordenação.
3. Implementar visualização da thread e composer de mensagem.
4. Implementar sidebar com edição rápida de lead/oportunidade/tarefas/notas.
5. Atualização reativa por websocket e fallback polling.

## Etapa 6 — Integração WAHA
1. `WahaProvider` com `createSession`, `getSessionStatus`, `sendTextMessage`.
2. Endpoint webhook único para eventos inbound e status.
3. Parser de evento com normalização para contrato interno.
4. Persistência idempotente e atualização de status de mensagens.

## Etapa 7 — Deploy local
1. Subir stack com Docker Compose (CRM, adapter, postgres, redis, waha).
2. Popular `.env` e rodar migrações.
3. Executar seed opcional para conta/sessão de teste.
4. Validar fluxo fim-a-fim: inbound -> lead/thread -> outbound.
