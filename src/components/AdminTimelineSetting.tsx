'use client';

import { useState } from 'react';
import { useTimelineVisibility } from './ClientShell';

export default function AdminTimelineSetting({ canManage }: { canManage: boolean }) {
  const { visibility, refresh, save } = useTimelineVisibility();
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const visible = visibility === 'visible' || visibility === 'unconfigured';
  const ready = visibility === 'visible' || visibility === 'hidden';

  async function toggle() {
    setFailed(false);
    setSaving(true);
    try {
      setFailed(!(await save(!visible)));
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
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
          disabled={!canManage || !ready || saving} onClick={toggle}
          className="inline-flex min-h-11 min-w-16 shrink-0 items-center justify-center rounded-full border border-[#8B7355] px-4 font-semibold text-[#6D5744] aria-checked:bg-[#76533F] aria-checked:text-white disabled:opacity-60">
          {ready || visibility === 'unconfigured' ? (visible ? 'On' : 'Off') : '…'}
        </button>
      </div>
      {(!canManage || visibility === 'unconfigured') && (
        <p className="mt-3 mb-0 text-sm">To enable this switch, complete the timeline setup in ADMIN_PASSWORD.md.</p>
      )}
      {visibility === 'unavailable' && <button className="mt-2 underline" onClick={() => void refresh()}>Retry</button>}
      {failed && <p className="mt-2 mb-0 text-sm text-red-800" role="alert">Could not save visibility. Check your connection and admin access, then try again.</p>}
    </section>
  );
}
