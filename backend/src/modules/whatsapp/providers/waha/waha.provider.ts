import type {
  ParsedIncomingWebhookEvent,
  ProviderSendResult,
  SendMediaMessageRequest,
  SendTextMessageRequest,
  WhatsappProvider,
} from '../../types/provider.types';

export class WahaProvider implements WhatsappProvider {
  constructor(private readonly baseUrl: string, private readonly apiKey: string) {
    void this.apiKey;
  }

  async createSession(name: string): Promise<{ sessionId: string; qrCode?: string }> {
    // TODO: chamar endpoint WAHA de criação de sessão
    return { sessionId: `session-${name}` };
  }

  async getSessionStatus(sessionId: string): Promise<{ status: string; phoneNumber?: string }> {
    void sessionId;
    return { status: 'connected' };
  }

  async sendTextMessage(input: SendTextMessageRequest): Promise<ProviderSendResult> {
    void input;
    return { externalMessageId: 'mock-message-id', status: 'sent', raw: {} };
  }

  async sendMediaMessage(input: SendMediaMessageRequest): Promise<ProviderSendResult> {
    void input;
    return { externalMessageId: 'mock-media-id', status: 'sent', raw: {} };
  }

  parseIncomingWebhook(payload: unknown): ParsedIncomingWebhookEvent {
    const unsafe = payload as Record<string, unknown>;
    return {
      type: (unsafe.event as ParsedIncomingWebhookEvent['type']) ?? 'message.received',
      accountSessionId: String(unsafe.session ?? ''),
      externalMessageId: unsafe.messageId ? String(unsafe.messageId) : undefined,
      chatId: unsafe.chatId ? String(unsafe.chatId) : undefined,
      from: unsafe.from ? String(unsafe.from) : undefined,
      to: unsafe.to ? String(unsafe.to) : undefined,
      body: unsafe.body ? String(unsafe.body) : undefined,
      status: unsafe.status as ParsedIncomingWebhookEvent['status'],
      raw: payload,
    };
  }

  get healthcheckUrl(): string {
    return `${this.baseUrl}/health`;
  }
}
