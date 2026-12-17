import { TableIcon } from './TableIcon';

export function ApiIcon({ id, className }: { id: string; className: string }) {
  if (id === 'web-table-query') return <TableIcon className={className} />;

  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 56 56" fill="none">
      <rect x="2" y="2" width="52" height="52" rx="12" fill="#e6f0ff" />
      <g stroke="#2268d2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        {id === 'expense-settlement' ? (
          <>
            <path d="M10 20h33l-7-7m10 23H13l7 7" />
            <circle cx="28" cy="28" r="10" fill="white" stroke="white" />
            <circle cx="28" cy="28" r="7" fill="#fa5212" stroke="none" />
          </>
        ) : id === 'amount-combination' ? (
          <>
            <rect x="11" y="11" width="13" height="13" rx="3" fill="white" />
            <rect x="11" y="32" width="13" height="13" rx="3" fill="white" />
            <rect x="32" y="32" width="13" height="13" rx="3" fill="white" />
            <path stroke="#fa5212" d="M32 17.5h13M38.5 11v13" />
          </>
        ) : id === 'shift-roster' ? (
          <>
            <rect x="10" y="13" width="36" height="32" rx="6" fill="white" />
            <path d="M10 23h36M19 10v7m18-7v7" />
            <path stroke="#fa5212" d="m21 34 5 5 10-10" />
          </>
        ) : (
          <>
            <path d="m19 19-10 9 10 9m18-18 10 9-10 9" />
            <path stroke="#fa5212" d="m31 14-6 28" />
          </>
        )}
      </g>
    </svg>
  );
}
