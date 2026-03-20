import type { ConversationListItem } from '../types/inbox.types';
import { ConversationListItemRow } from './ConversationListItem';

interface ConversationListProps {
  items: ConversationListItem[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

export function ConversationList({ items, selectedId, onSelect }: ConversationListProps) {
  return (
    <div>
      {items.map((item) => (
        <ConversationListItemRow
          key={item.id}
          item={item}
          selected={item.id === selectedId}
          onClick={() => onSelect(item.id)}
        />
      ))}
    </div>
  );
}
