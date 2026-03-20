export interface EnsureLeadInput {
  phoneE164: string;
  displayName?: string;
  chatId: string;
  accountSessionId: string;
}

export class WhatsappLeadSyncService {
  async ensurePersonAndThread(input: EnsureLeadInput): Promise<{ personId: string; threadId: string }> {
    // Regra MVP: deduplicar por phoneE164, criar Person com leadSource=WhatsApp se não existir
    void input;
    return { personId: 'todo-person-id', threadId: 'todo-thread-id' };
  }
}
