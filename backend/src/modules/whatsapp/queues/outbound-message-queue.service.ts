export interface OutboundMessageJob {
  threadId: string;
  body: string;
}

export class OutboundMessageQueueService {
  async enqueue(job: OutboundMessageJob): Promise<void> {
    // BullMQ producer: queue whatsapp:outbound with retries/backoff
    void job;
  }
}
