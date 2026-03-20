export interface WahaWebhookPayload {
  event: 'message.received' | 'message.status' | 'session.status';
  session: string;
  messageId?: string;
  chatId?: string;
  from?: string;
  to?: string;
  body?: string;
  status?: 'pending' | 'sent' | 'delivered' | 'read' | 'failed';
  timestamp?: string;
  [key: string]: unknown;
}
