export default function ProgressRing({ progress, accent, size = 80, strokeWidth = 7 }) {
  const accentColors = {
    personal:   'var(--accent-personal)',
    university: 'var(--accent-university)',
    work:       'var(--accent-work)',
  };
  const color = accentColors[accent] || accentColors.personal;

  const r = (size - strokeWidth * 2) / 2;
  const circ = 2 * Math.PI * r;
  const filled = circ * (progress / 100);
  const cx = size / 2;
  const cy = size / 2;

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="var(--bg-hover)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${filled} ${circ - filled}`}
        style={{ transition: 'stroke-dasharray 0.8s cubic-bezier(0.4,0,0.2,1)' }}
      />
    </svg>
  );
}
