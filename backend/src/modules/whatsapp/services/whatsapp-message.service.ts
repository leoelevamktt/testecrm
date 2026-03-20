import type { MessageDto, SendMessageDto } from '../dto/message.dto';
import type { OutboundMessageQueueService } from '../queues/outbound-message-queue.service';

export class WhatsappMessageService {
  constructor(private readonly outboundQueue: OutboundMessageQueueService) {}

  async listByThread(threadId: string): Promise<MessageDto[]> {
    void threadId;
    return [];
  }

  async send(threadId: string, input: SendMessageDto): Promise<void> {
    await this.outboundQueue.enqueue({ threadId, body: input.body });
  }

  async applyStatus(externalMessageId: string, status: string): Promise<void> {
    void externalMessageId;
    void status;
  }
}
