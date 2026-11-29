/** Diagrama original: memória única do console × RAM + VRAM separadas no PC. */

function Chip({ x, y, label, sub }: { x: number; y: number; label: string; sub: string }) {
  return (
    <g>
      <rect x={x} y={y} width="96" height="52" rx="10" fill="#151a22" stroke="#2c3644" />
      <text x={x + 48} y={y + 24} textAnchor="middle" fill="#e8ecf1" fontSize="15" fontWeight="600">
        {label}
      </text>
      <text x={x + 48} y={y + 41} textAnchor="middle" fill="#8f9aab" fontSize="11">
        {sub}
      </text>
    </g>
  )
}

export function ConsoleDiagram({ title, caption }: { title: string; caption: string }) {
  return (
    <figure className="rounded-2xl border border-line bg-panel/80 p-5 sm:p-6">
      <figcaption className="mb-4 flex items-baseline justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{title}</span>
        <span className="text-right text-xs text-muted">{caption}</span>
      </figcaption>
      <svg viewBox="0 0 320 210" className="mx-auto h-auto w-full max-w-sm" role="img" aria-label="Console: CPU e GPU ligadas à mesma memória">
        <Chip x={34} y={14} label="CPU" sub="processador" />
        <Chip x={190} y={14} label="GPU" sub="placa de vídeo" />
        <path d="M82 66 V112" stroke="#5eead4" strokeWidth="2" />
        <path d="M238 66 V112" stroke="#5eead4" strokeWidth="2" />
        <rect x="20" y="112" width="280" height="78" rx="14" fill="rgb(94 234 212 / 0.08)" stroke="#5eead4" strokeOpacity=".55" />
        <text x="160" y="146" textAnchor="middle" fill="#e8ecf1" fontSize="16" fontWeight="600">
          Memória única
        </text>
        <text x="160" y="168" textAnchor="middle" fill="#8f9aab" fontSize="12">
          o que um escreve, o outro já lê
        </text>
      </svg>
    </figure>
  )
}

export function PcDiagram({ title, caption }: { title: string; caption: string }) {
  return (
    <figure className="rounded-2xl border border-line bg-panel/80 p-5 sm:p-6">
      <figcaption className="mb-4 flex items-baseline justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-amber-200">{title}</span>
        <span className="text-right text-xs text-muted">{caption}</span>
      </figcaption>
      <svg viewBox="0 0 320 210" className="mx-auto h-auto w-full max-w-sm" role="img" aria-label="PC: RAM e VRAM separadas, com cópias nos dois sentidos">
        <Chip x={20} y={14} label="CPU" sub="processador" />
        <Chip x={204} y={14} label="GPU" sub="placa de vídeo" />
        <path d="M68 66 V112" stroke="#8f9aab" strokeWidth="2" />
        <path d="M252 66 V112" stroke="#8f9aab" strokeWidth="2" />
        <rect x="10" y="112" width="116" height="78" rx="14" fill="#151a22" stroke="#2c3644" />
        <text x="68" y="148" textAnchor="middle" fill="#e8ecf1" fontSize="16" fontWeight="600">RAM</text>
        <text x="68" y="168" textAnchor="middle" fill="#8f9aab" fontSize="11">cópia do console</text>
        <rect x="194" y="112" width="116" height="78" rx="14" fill="#151a22" stroke="#2c3644" />
        <text x="252" y="148" textAnchor="middle" fill="#e8ecf1" fontSize="16" fontWeight="600">VRAM</text>
        <text x="252" y="168" textAnchor="middle" fill="#8f9aab" fontSize="11">cópia na placa</text>
        <path className="flow" d="M132 138 H188" stroke="#fcd34d" strokeWidth="2.5" />
        <path d="M182 133 L189 138 L182 143" fill="none" stroke="#fcd34d" strokeWidth="2.5" />
        <path className="flow" d="M188 166 H132" stroke="#fdba74" strokeWidth="2" />
        <path d="M138 161 L131 166 L138 171" fill="none" stroke="#fdba74" strokeWidth="2" />
        <text x="160" y="128" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">~75 MB/f</text>
        <text x="160" y="186" textAnchor="middle" fill="#fdba74" fontSize="11">~5 MB/f</text>
        <rect x="118" y="78" width="84" height="24" rx="12" fill="rgb(252 211 77 / 0.1)" stroke="#fcd34d" strokeOpacity=".5" />
        <text x="160" y="94" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">nossa camada</text>
      </svg>
    </figure>
  )
}
