'use client';
import { useState } from 'react';
import { TeacherShell, Flow } from '@/components/Shells';
import { Btn, Card, Chip, Label } from '@/components/ui';
import { useStore, total, maxOf } from '@/lib/store';
import { exams, students } from '@/lib/data';
import { statusText } from '@/lib/labels';

export default function Release() {
  const { s, d } = useStore();
  const teacher = s.role === 'teacher';
  const subs = Object.values(s.submissions);
  const ready = subs.filter((x) => x.status === 'confirmed');
  const [sure, setSure] = useState(false);
  const names = ready.map((x) => students.find((t) => t.id === x.studentId)!.name);
  return (
    <TeacherShell title="Release results">
      <Flow step="release" />
      <p className="text-sm text-muted mb-4">Only confirmed results can be released. Students and parents are told at the same time.</p>
      <Card className="p-5 max-w-3xl">
        <ul className="divide-y divide-rule">
          {subs.map((x) => {
            const st = students.find((t) => t.id === x.studentId)!;
            return (
              <li key={x.id} className="py-3 flex items-center gap-3">
                <div>
                  <div className="font-semibold">{st.name}</div>
                  <div className="text-xs text-muted">{exams[x.examId].title}</div>
                </div>
                <Chip tone={x.status === 'released' ? 'sky' : x.status === 'confirmed' ? 'tint' : 'line'} className="ml-auto">{statusText[x.status]}</Chip>
                <span className="w-16 text-right font-display tabular-nums">{['confirmed', 'released'].includes(x.status) ? `${total(x)}/${maxOf(x.examId)}` : '—'}</span>
              </li>
            );
          })}
        </ul>
        {ready.length > 0 && (
          <div className="mt-4 rounded-xl bg-ice p-3 text-sm">
            <Label>What the pupil{ready.length === 1 ? '' : 's'} and parents will get</Label>
            Pupil: “Your result is back. Lukki has feedback for you!” · Parent: a weekly digest with confirmed results only.
          </div>
        )}
        {sure && (
          <div role="alertdialog" aria-label="Confirm release" className="mt-4 rounded-xl border-2 border-navy bg-white p-4 text-sm pop">
            <b>Release {ready.length} result{ready.length === 1 ? '' : 's'} ({names.join(', ')}) to the pupil{ready.length === 1 ? '' : 's'} and parents?</b>
            <p className="text-muted mt-1">They are told straight away. You cannot take a released result back from them.</p>
            <div className="flex gap-2 mt-3">
              <Btn onClick={() => { d({ type: 'release', ids: ready.map((x) => x.id) }); setSure(false); }}>Yes, release now</Btn>
              <Btn kind="ghost" onClick={() => setSure(false)}>Cancel</Btn>
            </div>
          </div>
        )}
        {!sure && (
          <div className="flex items-center gap-3 mt-4">
            <Btn disabled={!teacher || ready.length === 0} onClick={() => setSure(true)}>
              Release {ready.length} confirmed result{ready.length === 1 ? '' : 's'}
            </Btn>
            {!teacher && <span className="text-xs text-muted">Only Mrs Rasha can release results. Switch to Mrs Rasha in “Working as”.</span>}
            {teacher && ready.length === 0 && <span className="text-xs text-muted">Nothing is confirmed yet. Confirm grades first, then come back.</span>}
          </div>
        )}
      </Card>
    </TeacherShell>
  );
}
