import { Fragment, type ReactNode } from 'react'
import type { DataTable, Evidence, Stat, Status } from '../content/prd'

/** Renderiza **negrito** e `código` dentro de textos do arquivo de conteúdo. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean)
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('**') && p.endsWith('**')) return <strong key={i}><Inline text={p.slice(2, -2)} /></strong>
        if (p.startsWith('`') && p.endsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>
        return <Fragment key={i}>{p}</Fragment>
      })}
    </>
  )
}

const evidenceStyle: Record<Evidence, { label: string; cls: string; dot: string }> = {
  medido: {
    label: 'medido',
    cls: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-200',
    dot: 'bg-emerald-300',
  },
  estimado: {
    label: 'estimado',
    cls: 'border-dashed border-amber-300/50 bg-amber-300/5 text-amber-200',
    dot: 'bg-transparent ring-1 ring-amber-300',
  },
  'nao-validado': {
    label: 'não validado',
    cls: 'border-orange-400/45 bg-orange-400/10 text-orange-200',
    dot: 'bg-orange-300 animate-pulse',
  },
  meta: {
    label: 'meta',
    cls: 'border-sky-400/35 bg-sky-400/10 text-sky-200',
    dot: 'bg-sky-300',
  },
}

export function EvidenceBadge({ kind, className = '' }: { kind: Evidence; className?: string }) {
  const s = evidenceStyle[kind]
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide ${s.cls} ${className}`}
      title={`Evidência: ${s.label}`}
    >
      <span className={`size-1.5 rounded-full ${s.dot}`} aria-hidden />
      {s.label}
    </span>
  )
}

export const statusStyle: Record<Status, { label: string; cls: string; dot: string }> = {
  concluido: { label: 'concluído', cls: 'text-emerald-200 bg-emerald-400/10 border-emerald-400/30', dot: 'bg-emerald-300' },
  andamento: { label: 'em andamento', cls: 'text-teal-100 bg-teal-400/10 border-teal-300/40', dot: 'bg-teal-300 animate-pulse' },
  validacao: { label: 'em validação', cls: 'text-orange-200 bg-orange-400/10 border-orange-400/35', dot: 'bg-orange-300 animate-pulse' },
  planejado: { label: 'planejado', cls: 'text-sky-200 bg-sky-400/5 border-sky-400/25', dot: 'bg-sky-300/70' },
  pausado: { label: 'pausado', cls: 'text-zinc-300 bg-zinc-400/10 border-zinc-400/25', dot: 'bg-zinc-400' },
  descartado: { label: 'descartado', cls: 'text-rose-200 bg-rose-400/10 border-rose-400/25', dot: 'bg-rose-300' },
}

export function StatusBadge({ status }: { status: Status }) {
  const s = statusStyle[status]
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${s.cls}`}
    >
      <span className={`size-1.5 rounded-full ${s.dot}`} aria-hidden />
      {s.label}
    </span>
  )
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  aside,
}: {
  id: string
  eyebrow?: string
  title: string
  intro?: string
  children: ReactNode
  aside?: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line-soft py-16 sm:py-20">
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
          )}
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h2>
          {intro && (
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted sm:text-lg">
              <Inline text={intro} />
            </p>
          )}
        </div>
        {aside}
      </div>
      {children}
    </section>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-panel/80 p-5 shadow-[0_1px_0_0_rgb(255_255_255/0.03)_inset] transition-colors duration-200 hover:border-[#2e3947] sm:p-6 ${className}`}
    >
      {children}
    </div>
  )
}

export function StatCard({ stat }: { stat: Stat }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-muted">
          <Inline text={stat.label} />
        </p>
        <EvidenceBadge kind={stat.evidence} />
      </div>
      <p className="num mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-ink">
        <span
          className={`whitespace-nowrap font-semibold tracking-tight ${stat.value.length > 7 ? 'text-3xl' : 'text-4xl'}`}
        >
          {stat.value}
        </span>
        {stat.unit && <span className="text-base text-muted">{stat.unit}</span>}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-2">
        <Inline text={stat.detail} />
      </p>
      {stat.source && <p className="mt-auto pt-4 font-mono text-[11px] text-muted/80">fonte: {stat.source}</p>}
    </Card>
  )
}

export function BulletList({ items, tone = 'accent' }: { items: string[]; tone?: 'accent' | 'muted' }) {
  return (
    <ul className="space-y-3">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
          <span
            className={`mt-2.5 h-px w-3 shrink-0 ${tone === 'accent' ? 'bg-accent' : 'bg-muted'}`}
            aria-hidden
          />
          <span>
            <Inline text={t} />
          </span>
        </li>
      ))}
    </ul>
  )
}

export function DataTableView({ table }: { table: DataTable }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-panel/70">
      <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-ink">
            <Inline text={table.title} />
          </h3>
          {table.intro && (
            <p className="mt-1 text-sm leading-relaxed text-muted">
              <Inline text={table.intro} />
            </p>
          )}
        </div>
        <EvidenceBadge kind={table.evidence} className="self-start" />
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`Tabela: ${table.title.replace(/[`*]/g, '')}`}>
        <table className="num w-full border-collapse text-sm">
          <thead>
            <tr className="bg-panel-2/70">
              {table.columns.map((c, i) => (
                <th
                  key={i}
                  scope="col"
                  className={`px-3 py-2.5 align-bottom text-xs font-medium leading-snug text-muted first:pl-5 last:pr-5 sm:first:pl-6 ${
                    table.align?.[i] === 'r' ? 'text-right' : 'text-left'
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r} className="border-t border-line-soft transition-colors hover:bg-white/[0.02]">
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className={`px-3 py-3 align-top text-ink-2 first:pl-5 first:font-medium first:text-ink last:pr-5 sm:first:pl-6 ${
                      table.align?.[i] === 'r' ? 'whitespace-nowrap text-right' : 'max-w-[22rem] text-left'
                    }`}
                  >
                    <Inline text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(table.notes?.length || table.source) && (
        <div className="space-y-2 border-t border-line px-5 py-4 sm:px-6">
          {table.notes?.map((n, i) => (
            <p key={i} className="text-sm leading-relaxed text-ink-2">
              <Inline text={n} />
            </p>
          ))}
          <p className="font-mono text-[11px] text-muted/80">fonte: {table.source}</p>
        </div>
      )}
    </div>
  )
}

/** A mesma tabela do arquivo de conteúdo, mostrada como um cartão por linha (para tabelas de texto). */
export function TableAsCards({ table }: { table: DataTable }) {
  const [c0, c1, ...rest] = table.columns
  return (
    <div className="rounded-2xl border border-line bg-panel/70">
      <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <h3 className="text-lg font-semibold tracking-tight text-ink">
          <Inline text={table.title} />
        </h3>
        <EvidenceBadge kind={table.evidence} className="self-start" />
      </div>
      <ul className="divide-y divide-line-soft">
        {table.rows.map((row, r) => {
          const [v0, v1, ...vals] = row
          return (
            <li key={r} className="grid gap-4 px-5 py-5 sm:px-6 lg:grid-cols-[12rem_1fr] lg:gap-8">
              <div>
                <p className="text-sm font-semibold text-accent" aria-label={c0}>
                  {v0}
                </p>
                <p className="mt-1 text-[15px] leading-snug text-ink-2" aria-label={c1}>
                  <Inline text={v1} />
                </p>
              </div>
              <dl className={`grid gap-x-6 gap-y-3 ${rest.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                {rest.map((col, i) => (
                  <div key={col}>
                    <dt className="text-[11px] font-medium uppercase tracking-wide text-muted">{col}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-ink-2">
                      <Inline text={vals[i] ?? ''} />
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          )
        })}
      </ul>
      <div className="space-y-2 border-t border-line px-5 py-4 sm:px-6">
        {table.notes?.map((n, i) => (
          <p key={i} className="text-sm leading-relaxed text-ink-2">
            <Inline text={n} />
          </p>
        ))}
        <p className="font-mono text-[11px] text-muted/80">fonte: {table.source}</p>
      </div>
    </div>
  )
}

export function DiscordButton({ href, label, size = 'md' }: { href: string; label: string; size?: 'sm' | 'md' | 'lg' }) {
  const pad = size === 'lg' ? 'px-6 py-3.5 text-base' : size === 'sm' ? 'px-3.5 py-2 text-sm' : 'px-5 py-3 text-sm'
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-xl bg-discord font-semibold text-white shadow-lg shadow-[#5865f2]/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#6b76f5] active:translate-y-0 active:scale-[0.98] ${pad}`}
    >
      <DiscordGlyph />
      {label}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
        →
      </span>
    </a>
  )
}

/** Ícone de balão de conversa genérico (não é o logotipo do Discord). */
function DiscordGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" strokeLinejoin="round" />
      <path d="M9 9.5h.01M12 9.5h.01M15 9.5h.01" strokeLinecap="round" strokeWidth="2.6" />
    </svg>
  )
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
  return `${d} de ${months[m - 1]} de ${y}`
}
