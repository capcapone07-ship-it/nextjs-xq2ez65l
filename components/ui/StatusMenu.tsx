'use client';

import { useEffect, useRef, useState } from 'react';
import { TaskStatus } from '../../types/task';

interface StatusMenuProps {
  status: TaskStatus;
  onChange: (status: TaskStatus) => void;
}

const options: {
  value: TaskStatus;
  label: string;
  dot: string;
  text: string;
}[] = [
  {
    value: 'todo',
    label: 'De făcut',
    dot: 'bg-gray-400',
    text: 'text-gray-600 dark:text-gray-300',
  },
  {
    value: 'in-progress',
    label: 'În lucru',
    dot: 'bg-blue-500',
    text: 'text-blue-700 dark:text-blue-300',
  },
  {
    value: 'done',
    label: 'Finalizat',
    dot: 'bg-green-500',
    text: 'text-green-700 dark:text-green-300',
  },
];

export default function StatusMenu({ status, onChange }: StatusMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === status)!;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-gray-50 dark:bg-gray-700/60 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${current.text}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${current.dot}`} />
        {current.label}
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      <div
        className={`absolute z-10 mt-1.5 w-40 origin-top-left rounded-xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5 dark:ring-white/10 py-1 transition-all duration-150 ${
          open
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
        }`}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => {
              onChange(option.value);
              setOpen(false);
            }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-gray-50 dark:hover:bg-gray-700/60 transition-colors"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${option.dot}`} />
            <span className={option.value === status ? 'font-medium' : ''}>
              {option.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
