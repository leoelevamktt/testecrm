import type { WhatsappMessageStatus } from '../types/provider.types';

export interface SendMessageDto {
  body: string;
}

export interface MessageDto {
  id: string;
  threadId: string;
  direction: 'inbound' | 'outbound';
  type: 'text' | 'image' | 'audio' | 'video' | 'document' | 'system';
  body?: string;
  status: WhatsappMessageStatus;
  createdAt: string;
}
