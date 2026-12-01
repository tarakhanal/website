'use client';

import { useState, type FormEvent } from 'react';
import { signInWeddingAdmin } from '@/lib/weddingAdmin';
import { useTimelineVisibility } from './ClientShell';

export default function AdminTimelineSetting({ canManage }: { canManage: boolean }) {
  const { visibility, refresh, save } = useTimelineVisibility();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [requestedVisibility, setRequestedVisibility] = useState<boolean | null>(null);
  const visible = visibility === 'visible' || visibility === 'unconfigured';
  const ready = visibility === 'visible' || visibility === 'hidden';

  async function applyVisibility(nextVisible: boolean, credentials?: { email: string; password: string }) {
    setSaving(true);
    setError('');
    try {
      if (credentials) {
        const signInError = await signInWeddingAdmin(credentials.email, credentials.password);
        if (signInError) {
          setError(signInError);
          return;
        }
      }
      setRequestedVisibility(null);
      if (!(await save(nextVisible))) {
        setError('Could not save visibility. Check your connection and timeline update permission, then try again.');
      }
    } catch {
      setError('Could not reach Supabase. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  function toggle() {
    setError('');
    if (canManage) void applyVisibility(!visible);
    else setRequestedVisibility(!visible);
  }

  function authorizeChange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (requestedVisibility === null || !ready || saving) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const credentials = { email: String(fields.get('email')), password: String(fields.get('password')) };
    const passwordField = form.elements.namedItem('password');
    if (passwordField instanceof HTMLInputElement) passwordField.value = '';
    void applyVisibility(requestedVisibility, credentials);
  }

  return (
    <section className="mb-8 rounded-xl border-2 border-[#D4AF85] bg-white p-6 shadow-lg">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 id="timeline-setting" className="mb-1 text-2xl text-[#C41E3A]">Wedding day timeline</h2>
          <p className="m-0 text-sm text-[#6D5744]" role="status">
            {saving ? 'Saving…' : visibility === 'loading' ? 'Loading visibility…' :
              visibility === 'unavailable' ? 'Could not load visibility.' :
              visible ? 'Visible to guests' : 'Hidden from guests'}
          </p>
        </div>
        <button type="button" role="switch" aria-labelledby="timeline-setting" aria-checked={visible}
          disabled={!ready || saving || requestedVisibility !== null} onClick={toggle}
          className="inline-flex min-h-11 min-w-16 shrink-0 items-center justify-center rounded-full border border-[#8B7355] px-4 font-semibold text-[#6D5744] aria-checked:bg-[#76533F] aria-checked:text-white disabled:opacity-60">
          {ready || visibility === 'unconfigured' ? (visible ? 'On' : 'Off') : '…'}
        </button>
      </div>
      {requestedVisibility !== null && (
        <form onSubmit={authorizeChange} className="mt-4 space-y-3 border-t border-[#E8DDD5] pt-4">
          <p className="mb-0 text-sm">Use your Supabase wedding admin account to {requestedVisibility ? 'show' : 'hide'} the timeline for all guests.</p>
          <div>
            <label className="ui-label" htmlFor="timeline-email">Wedding admin email</label>
            <input id="timeline-email" name="email" type="email" autoComplete="username" required autoFocus disabled={saving} className="ui-input" />
          </div>
          <div>
            <label className="ui-label" htmlFor="timeline-password">Supabase admin password</label>
            <input id="timeline-password" name="password" type="password" autoComplete="current-password" required disabled={saving} className="ui-input" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" disabled={!ready || saving} className="ui-btn ui-btn-primary">
              {saving ? 'Saving…' : requestedVisibility ? 'Sign in and show timeline' : 'Sign in and hide timeline'}
            </button>
            <button type="button" disabled={saving} className="ui-btn ui-btn-ghost"
              onClick={() => { setRequestedVisibility(null); setError(''); }}>Cancel</button>
          </div>
        </form>
      )}
      {visibility === 'unconfigured' && <p className="mt-3 mb-0 text-sm">Run TIMELINE_VISIBILITY.sql in the Supabase SQL Editor, then retry.</p>}
      {(visibility === 'unavailable' || visibility === 'unconfigured') && (
        <button className="mt-2 underline" onClick={() => void refresh()}>Retry</button>
      )}
      {error && <p className="mt-2 mb-0 text-sm text-red-800" role="alert">{error}</p>}
    </section>
  );
}
