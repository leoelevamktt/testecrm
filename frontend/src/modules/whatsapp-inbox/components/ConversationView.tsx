import type { ConversationMessage } from '../types/inbox.types';
import { MessageBubble } from './MessageBubble';

export function ConversationView({ messages }: { messages: ConversationMessage[] }) {
  return (
    <section>
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </section>
  );
}
