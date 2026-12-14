// A wavy "thread" line that sews itself in on scroll (see .stitch-line in globals.css). Decorative only.
export default function StitchLine({ className = '', color = '#FFC700' }: { className?: string; color?: string }) {
  return (
    <svg className={`stitch-line ${className}`} viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 12 C 50 2, 100 22, 150 12 S 250 2, 300 12 S 400 22, 450 12 S 550 2, 600 12" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
