import { useState } from 'react';
import type { ConversationListItem, ConversationMessage, LeadSidebarData } from '../types/inbox.types';
import { ConversationList } from '../components/ConversationList';
import { ConversationView } from '../components/ConversationView';
import { InboxLayout } from '../components/InboxLayout';
import { LeadSidebar } from '../components/LeadSidebar';
import { MessageComposer } from '../components/MessageComposer';
import { ThreadFilters } from '../components/ThreadFilters';
import { ThreadHeader } from '../components/ThreadHeader';

export function WhatsAppInboxPage() {
  const [threads] = useState<ConversationListItem[]>([]);
  const [messages] = useState<ConversationMessage[]>([]);
  const [lead] = useState<LeadSidebarData | undefined>(undefined);
  const [selectedThreadId, setSelectedThreadId] = useState<string | undefined>();

  return (
    <InboxLayout
      left={
        <>
          <ThreadFilters />
          <ConversationList items={threads} selectedId={selectedThreadId} onSelect={setSelectedThreadId} />
        </>
      }
      center={
        <>
          <ThreadHeader title="WhatsApp Inbox" />
          <ConversationView messages={messages} />
          <MessageComposer onSend={async () => undefined} />
        </>
      }
      right={<LeadSidebar lead={lead} />}
    />
  );
}
