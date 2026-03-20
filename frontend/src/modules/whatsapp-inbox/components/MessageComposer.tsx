import { useState } from 'react';

interface MessageComposerProps {
  onSend: (body: string) => Promise<void>;
}

export function MessageComposer({ onSend }: MessageComposerProps) {
  const [body, setBody] = useState('');

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        if (!body.trim()) return;
        await onSend(body);
        setBody('');
      }}
    >
      <input value={body} onChange={(event) => setBody(event.target.value)} placeholder="Responder no WhatsApp" />
      <button type="submit">Enviar</button>
    </form>
  );
}
