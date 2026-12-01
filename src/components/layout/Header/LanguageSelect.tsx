'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/content/types';
import { Icon } from '@/components/ui';
import styles from './Header.module.css';

interface LanguageSelectProps {
  languages: { code: Locale; label: string }[];
  current: Locale;
  label: string;
  onSelect: (code: Locale) => void;
}

/** Izbor jezika (desktop). Prelazi na istu stranicu na izabranom jeziku. */
export function LanguageSelect({ languages, current, label, onSelect }: LanguageSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const selected = languages.find((l) => l.code === current) ?? languages[0];

  return (
    <div className={styles.lang} ref={ref}>
      <button
        type="button"
        className={styles.langTrigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${selected.label}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="globe" size={18} />
        <span>{selected.label}</span>
        <Icon name="chevron-down" size={12} className={open ? styles.chevronUp : undefined} />
      </button>
      {open && (
        <ul className={styles.langMenu} role="listbox" aria-label={label}>
          {languages.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                lang={l.code}
                aria-selected={l.code === current}
                className={styles.langOption}
                onClick={() => {
                  setOpen(false);
                  onSelect(l.code);
                }}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
