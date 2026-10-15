"use client";

import { useEffect, useState } from "react";

export default function Checklist({ storageKey, items }: { storageKey: string; items: string[] }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === items.length) setDone(parsed.map(Boolean));
      }
    } catch {
      /* storage unavailable: keep in-memory state */
    }
  }, [storageKey, items.length]);

  const toggle = (i: number) => {
    setDone((prev) => {
      const next = prev.map((v, idx) => (idx === i ? !v : v));
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const count = done.filter(Boolean).length;
  const pct = Math.round((count / items.length) * 100);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold text-slate-900">
          {count} of {items.length} done
        </span>
        <span className="text-slate-500">{pct}%</span>
      </div>
      <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: "#e8434a" }} />
      </div>
      <ul className="space-y-1">
        {items.map((text, i) => (
          <li key={text}>
            <label className="flex cursor-pointer items-start gap-3 rounded-md p-2 text-sm text-slate-700 hover:bg-slate-50">
              <input
                type="checkbox"
                checked={done[i]}
                onChange={() => toggle(i)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#e8434a]"
              />
              <span className={done[i] ? "text-slate-400 line-through" : ""}>{text}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
