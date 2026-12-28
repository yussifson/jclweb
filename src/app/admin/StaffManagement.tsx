'use client';

import { useState } from 'react';

type Member = { id: string; email: string; role: 'staff' | 'super_admin' };

export default function StaffManagement() {
  const [members, setMembers] = useState<Member[]>([]);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function manage(operation: 'list' | 'grant' | 'revoke', target = '') {
    if (busy) return;
    setBusy(true);
    setMessage('');
    try {
      const body = new FormData();
      body.set('operation', operation);
      body.set('target', target);
      const response = await fetch('/api/tonefo?action=staff', {
        method: 'POST',
        headers: { 'x-tonefo': '1' },
        body,
      });
      const result = await response.json();
      if (!response.ok) throw Error(result.error);
      setMembers(result.members);
      if (operation === 'grant') {
        setEmail('');
        setMessage('Staff access confirmed for ' + target + '.');
      }
      if (operation === 'revoke') setMessage('Staff access removed.');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not load staff.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <details
      className="tf-panel mb-5"
      onToggle={(event) => {
        if (event.currentTarget.open) void manage('list');
      }}
    >
      <summary className="cursor-pointer font-bold">Staff Management</summary>
      <p className="mt-4">
        Staff can edit and publish products. Only super admins can delete
        products or manage access.
      </p>
      <form
        className="tf-tools"
        onSubmit={(event) => {
          event.preventDefault();
          if (
            confirm(
              'Grant product editing and publishing access to ' +
                email.trim() +
                '?',
            )
          )
            void manage('grant', email.trim());
        }}
      >
        <label className="grow">
          Confirmed Supabase user email
          <input
            type="email"
            required
            value={email}
            disabled={busy}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <button className="button" disabled={busy}>
          Grant staff access
        </button>
      </form>
      <p role="status">{busy ? 'Checking staff access…' : message}</p>
      {members.map((person) => (
        <div key={person.id} className="tf-row">
          <div>{person.email}</div>
          {person.role === 'super_admin' ? (
            <span>Super Admin</span>
          ) : (
            <button
              disabled={busy}
              onClick={() => {
                if (confirm('Remove staff access for ' + person.email + '?'))
                  void manage('revoke', person.id);
              }}
            >
              Remove access
            </button>
          )}
        </div>
      ))}
    </details>
  );
}
