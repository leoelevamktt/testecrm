import type { AssignThreadDto, ThreadDetailDto, ThreadListItemDto, UpdateThreadStageDto } from '../dto/thread.dto';

export class WhatsappThreadService {
  async list(): Promise<ThreadListItemDto[]> {
    return [];
  }

  async getById(threadId: string): Promise<ThreadDetailDto | null> {
    return null;
  }

  async assign(threadId: string, input: AssignThreadDto): Promise<void> {
    void threadId;
    void input;
  }

  async updateStage(threadId: string, input: UpdateThreadStageDto): Promise<void> {
    void threadId;
    void input;
  }

  async markRead(threadId: string): Promise<void> {
    void threadId;
  }
}
