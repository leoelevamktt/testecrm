import type { LeadSidebarData } from '../types/inbox.types';
import { LeadQuickActions } from './LeadQuickActions';

export function LeadSidebar({ lead }: { lead?: LeadSidebarData }) {
  if (!lead) return <div>Selecione uma conversa.</div>;

  return (
    <section>
      <h3>{lead.name}</h3>
      <p>{lead.phone}</p>
      <p>{lead.email}</p>
      <p>{lead.company}</p>
      <LeadQuickActions />
    </section>
  );
}
