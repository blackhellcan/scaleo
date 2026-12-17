export function ArrowCircle({ size = 24 }) {
  return (
    <svg className="arrow-circle" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 15l6-6M10 9h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const s = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const socials = [
  {
    label: 'LinkedIn',
    icon: (
      <svg {...s}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16M8 7.5v.01M12 16v-5.5M12 13c0-1.7 1-2.6 2.3-2.6S16.5 11.3 16.5 13v3" /></svg>
    ),
  },
  {
    label: 'Instagram',
    icon: (
      <svg {...s}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5v.01" /></svg>
    ),
  },
  {
    label: 'Facebook',
    icon: <svg {...s}><path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6H14v-6h2.5l.5-3.5h-3V8.5c0-.3.2-.5.5-.5z" /></svg>,
  },
  { label: 'X', icon: <svg {...s}><path d="M4 4l16 16M20 4L4 20" /></svg> },
  {
    label: 'WhatsApp',
    icon: (
      <svg {...s}><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" /><path d="M9.5 9c0 3 2.5 5.5 5.5 5.5l1-1.3-1.8-.9-.8.8c-1-.4-1.9-1.3-2.3-2.3l.8-.8-.9-1.8z" /></svg>
    ),
  },
];
