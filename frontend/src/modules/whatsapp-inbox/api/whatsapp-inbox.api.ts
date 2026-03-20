import type { ConversationListItem, ConversationMessage } from '../types/inbox.types';

export class WhatsappInboxApi {
  async getThreads(): Promise<ConversationListItem[]> {
    return [];
  }

  async getMessages(threadId: string): Promise<ConversationMessage[]> {
    void threadId;
    return [];
  }

  async sendMessage(threadId: string, body: string): Promise<void> {
    void threadId;
    void body;
  }
}
