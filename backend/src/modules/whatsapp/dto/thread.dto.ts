export interface ThreadListItemDto {
  id: string;
  personId: string;
  displayName: string;
  phoneE164: string;
  lastMessageAt: string;
  lastMessagePreview: string;
  unreadCount: number;
  assignedUserId?: string;
  stage?: string;
  tags: string[];
  status: 'open' | 'archived' | 'closed';
}

export interface ThreadDetailDto extends ThreadListItemDto {
  companyId?: string;
  opportunityId?: string;
  ownerId?: string;
  score?: number;
}

export interface AssignThreadDto {
  assignedUserId: string;
}

export interface UpdateThreadStageDto {
  pipelineId: string;
  stageId: string;
}
