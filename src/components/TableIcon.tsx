export function TableIcon({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 56 56" fill="none">
      <rect x="2" y="5" width="52" height="46" rx="10" fill="#2268d2" />
      <path d="M4 19h48v22a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z" fill="#e6f0ff" />
      <path d="M4 34h48M21 19v30" stroke="#2268d2" strokeWidth="2" />
      <rect x="26" y="23" width="22" height="7" rx="3.5" fill="#fa5212" />
      <path d="M10 12h6m10 0h13" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
