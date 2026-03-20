import type { ConversationMessage } from '../types/inbox.types';

export function MessageBubble({ message }: { message: ConversationMessage }) {
  const inbound = message.direction === 'inbound';
  return (
    <div style={{ textAlign: inbound ? 'left' : 'right', marginBottom: 8 }}>
      <span>{message.body}</span>
      <small> {message.status}</small>
    </div>
  );
}
