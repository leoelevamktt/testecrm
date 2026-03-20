export interface ConversationListItem {
  id: string;
  displayName: string;
  phoneE164: string;
  lastMessagePreview: string;
  lastMessageAt: string;
  unreadCount: number;
  assignedUserId?: string;
  stage?: string;
  tags: string[];
}

export interface ConversationMessage {
  id: string;
  direction: 'inbound' | 'outbound';
  type: 'text' | 'image' | 'audio' | 'video' | 'document' | 'system';
  body?: string;
  status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed';
  createdAt: string;
}

export interface LeadSidebarData {
  personId: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  ownerId?: string;
  pipelineStage?: string;
  tags: string[];
}
