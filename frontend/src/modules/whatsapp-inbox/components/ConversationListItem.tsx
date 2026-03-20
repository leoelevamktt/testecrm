import type { ConversationListItem } from '../types/inbox.types';

interface ConversationListItemProps {
  item: ConversationListItem;
  selected: boolean;
  onClick: () => void;
}

export function ConversationListItemRow({ item, selected, onClick }: ConversationListItemProps) {
  return (
    <button onClick={onClick} style={{ width: '100%', background: selected ? '#f1f5f9' : 'white' }}>
      <div>{item.displayName}</div>
      <small>{item.lastMessagePreview}</small>
    </button>
  );
}
