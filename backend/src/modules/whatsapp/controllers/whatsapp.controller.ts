import type { SendMessageDto } from '../dto/message.dto';
import type { AssignThreadDto, UpdateThreadStageDto } from '../dto/thread.dto';
import type { WhatsappMessageService } from '../services/whatsapp-message.service';
import type { WhatsappThreadService } from '../services/whatsapp-thread.service';
import type { WhatsappWebhookService } from '../services/whatsapp-webhook.service';

export class WhatsappController {
  constructor(
    private readonly webhookService: WhatsappWebhookService,
    private readonly threadService: WhatsappThreadService,
    private readonly messageService: WhatsappMessageService,
  ) {}

  async postWahaWebhook(payload: unknown): Promise<{ ok: true }> {
    await this.webhookService.handleWahaWebhook(payload);
    return { ok: true };
  }

  async getThreads() {
    return this.threadService.list();
  }

  async getThreadById(threadId: string) {
    return this.threadService.getById(threadId);
  }

  async postThreadMessage(threadId: string, body: SendMessageDto): Promise<{ queued: true }> {
    await this.messageService.send(threadId, body);
    return { queued: true };
  }

  async patchThreadAssign(threadId: string, body: AssignThreadDto): Promise<{ ok: true }> {
    await this.threadService.assign(threadId, body);
    return { ok: true };
  }

  async patchThreadStage(threadId: string, body: UpdateThreadStageDto): Promise<{ ok: true }> {
    await this.threadService.updateStage(threadId, body);
    return { ok: true };
  }
}
