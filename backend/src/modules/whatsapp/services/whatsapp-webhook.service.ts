import type { WhatsappMessageService } from './whatsapp-message.service';
import type { WhatsappLeadSyncService } from './whatsapp-lead-sync.service';
import type { WhatsappProvider } from '../types/provider.types';

export class WhatsappWebhookService {
  constructor(
    private readonly provider: WhatsappProvider,
    private readonly leadSyncService: WhatsappLeadSyncService,
    private readonly messageService: WhatsappMessageService,
  ) {}

  async handleWahaWebhook(payload: unknown): Promise<void> {
    const event = this.provider.parseIncomingWebhook(payload);

    if (event.type === 'message.received' && event.from && event.chatId) {
      const linked = await this.leadSyncService.ensurePersonAndThread({
        accountSessionId: event.accountSessionId,
        chatId: event.chatId,
        displayName: event.from,
        phoneE164: event.from,
      });
      void linked;
      return;
    }

    if (event.type === 'message.status' && event.externalMessageId && event.status) {
      await this.messageService.applyStatus(event.externalMessageId, event.status);
    }
  }
}
