import type { WhatsappProvider } from '../types/provider.types';

export class WhatsappSessionService {
  constructor(private readonly provider: WhatsappProvider) {}

  async create(name: string) {
    return this.provider.createSession(name);
  }

  async getStatus(sessionId: string) {
    return this.provider.getSessionStatus(sessionId);
  }
}
