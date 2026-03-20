export interface WhatsappAccountEntity {
  id: string;
  name: string;
  provider: 'waha';
  sessionId: string;
  status: 'disconnected' | 'pairing' | 'connected' | 'error';
  phoneNumber?: string;
  isActive: boolean;
  lastSyncAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WhatsappThreadEntity {
  id: string;
  whatsappAccountId: string;
  personId: string;
  companyId?: string;
  opportunityId?: string;
  chatId: string;
  phoneE164: string;
  displayName?: string;
  lastMessageAt: string;
  lastMessagePreview?: string;
  unreadCount: number;
  assignedUserId?: string;
  status: 'open' | 'archived' | 'closed';
  source: 'whatsapp';
  createdAt: string;
  updatedAt: string;
}

export interface WhatsappMessageEntity {
  id: string;
  threadId: string;
  externalMessageId?: string;
  direction: 'inbound' | 'outbound';
  type: 'text' | 'image' | 'audio' | 'video' | 'document' | 'system';
  body?: string;
  mediaUrl?: string;
  mimeType?: string;
  status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed';
  sentAt?: string;
  deliveredAt?: string;
  readAt?: string;
  failedAt?: string;
  errorMessage?: string;
  rawPayload: unknown;
  createdAt: string;
  updatedAt: string;
}
