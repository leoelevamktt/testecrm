export type WhatsappMessageStatus = 'pending' | 'sent' | 'delivered' | 'read' | 'failed';

export interface SendTextMessageRequest {
  accountSessionId: string;
  to: string;
  body: string;
  threadId: string;
  correlationId?: string;
}

export interface SendMediaMessageRequest extends SendTextMessageRequest {
  mediaUrl: string;
  mimeType: string;
  filename?: string;
}

export interface ProviderSendResult {
  externalMessageId: string;
  status: WhatsappMessageStatus;
  raw: unknown;
}

export interface ParsedIncomingWebhookEvent {
  type: 'message.received' | 'message.status' | 'session.status';
  accountSessionId: string;
  externalMessageId?: string;
  chatId?: string;
  from?: string;
  to?: string;
  body?: string;
  messageType?: 'text' | 'image' | 'audio' | 'video' | 'document' | 'system';
  status?: WhatsappMessageStatus;
  timestamp?: string;
  raw: unknown;
}

export interface WhatsappProvider {
  createSession(name: string): Promise<{ sessionId: string; qrCode?: string }>;
  getSessionStatus(sessionId: string): Promise<{ status: string; phoneNumber?: string }>;
  sendTextMessage(input: SendTextMessageRequest): Promise<ProviderSendResult>;
  sendMediaMessage(input: SendMediaMessageRequest): Promise<ProviderSendResult>;
  parseIncomingWebhook(payload: unknown): ParsedIncomingWebhookEvent;
}
