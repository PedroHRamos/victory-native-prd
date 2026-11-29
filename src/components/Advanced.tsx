import { prd } from '../content/prd'
import {
  BulletList,
  Card,
  DataTableView,
  DiscordButton,
  EvidenceBadge,
  Inline,
  Section,
  StatCard,
  StatusBadge,
  TableAsCards,
} from './ui'

const a = prd.advanced

const toc = [
  { id: 'arquitetura', label: 'Arquitetura' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'engenharia-reversa', label: 'Engenharia reversa' },
  { id: 'fases-itens', label: 'Fases 1–4' },
  { id: 'resultados', label: 'Resultados medidos' },
  { id: 'fase2', label: 'Desenho da Fase 2' },
  { id: 'fase3', label: 'Desenho da Fase 3' },
  { id: 'protocolo', label: 'Protocolo de medição' },
  { id: 'convencoes', label: 'Convenções' },
  { id: 'contribuir', label: 'Como contribuir' },
  { id: 'riscos', label: 'Riscos' },
]

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Advanced() {
  return (
    <div className="wrap">
      <div className="enter pt-12 sm:pt-16">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">Avançado</p>
        <h1 className="max-w-4xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Arquitetura, números, fases e regras do projeto.
        </h1>
        <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-ink-2">
          <Inline text={a.intro} />
        </p>
        <nav aria-label="Seções da aba Avançado" className="mt-8 lg:hidden">
          <ul className="flex gap-2 overflow-x-auto pb-2">
            {toc.map((t) => (
              <li key={t.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => goTo(t.id)}
                  className="min-h-11 rounded-full border border-line bg-panel px-4 text-sm text-ink-2 transition hover:border-accent/50 hover:text-ink"
                >
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-6 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <nav aria-label="Seções da aba Avançado" className="sticky top-28 pt-16">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Nesta aba</p>
            <ul className="space-y-0.5 border-l border-line">
              {toc.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => goTo(t.id)}
                    className="-ml-px block w-full border-l border-transparent py-1.5 pl-4 text-left text-sm text-muted transition hover:border-accent hover:text-ink"
                  >
                    {t.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <DiscordButton href={prd.links.discord} label="Discord" size="sm" />
            </div>
          </nav>
        </aside>

        <div className="min-w-0">
          <Architecture />
          <Diagnosis />
          <ReAnswers />
          <PhaseItems />
          <Results />
          <Phase2 />
          <Phase3 />
          <Protocol />
          <Conventions />
          <Contributing />
          <Risks />
        </div>
      </div>
    </div>
  )
}

function Architecture() {
  const s = a.architecture
  return (
    <Section id="arquitetura" eyebrow="Como funciona" title={s.title} intro={s.intro}>
      <ol className="space-y-3">
        {s.layers.map((l, i) => {
          const hot = l.name.startsWith('Camada de tradução')
          const future = l.crate.startsWith('alvo')
          return (
            <li key={l.name}>
              <Card className={`grid gap-3 md:grid-cols-[14rem_1fr] md:gap-6 ${hot ? 'border-amber-300/40 bg-amber-300/[0.04]' : ''} ${future ? 'border-dashed' : ''}`}>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="font-semibold tracking-tight">{l.name}</h3>
                  </div>
                  <p className={`mt-1.5 font-mono text-xs ${future ? 'text-sky-200' : hot ? 'text-amber-200' : 'text-accent'}`}>{l.crate}</p>
                </div>
                <p className="text-sm leading-relaxed text-ink-2">
                  <Inline text={l.text} />
                </p>
              </Card>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

function Diagnosis() {
  const d = a.diagnosis
  const max = Math.max(...d.profile.bars.map((b) => b.value))
  return (
    <Section id="diagnostico" eyebrow="Onde o tempo está" title={d.title} intro={d.intro}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {d.stats.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>

      <Card className="mt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">{d.profile.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              <Inline text={d.profile.intro} />
            </p>
          </div>
          <EvidenceBadge kind={d.profile.evidence} className="self-start" />
        </div>
        <ul className="mt-6 space-y-3">
          {d.profile.bars.map((b) => (
            <li key={b.label} className="grid gap-1.5 sm:grid-cols-[17rem_1fr_4.5rem] sm:items-center sm:gap-4">
              <span className="font-mono text-xs text-ink-2">{b.label}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-panel-2">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-accent-strong/60 to-accent"
                  style={{ width: `${(b.value / max) * 100}%` }}
                />
              </span>
              <span className="num text-xs text-muted sm:text-right">{b.display}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-ink-2">
          <Inline text={d.profile.conclusion} />
        </p>
        <p className="mt-2 font-mono text-[11px] text-muted/80">fonte: {d.profile.source}</p>
      </Card>

      <div className="mt-6">
        <DataTableView table={d.baseline} />
      </div>

      <Card className="mt-6">
        <h3 className="mb-4 text-lg font-semibold tracking-tight">{d.memory.title}</h3>
        <BulletList items={d.memory.items} />
        <p className="mt-4 font-mono text-[11px] text-muted/80">fonte: {d.memory.source}</p>
      </Card>
    </Section>
  )
}

function ReAnswers() {
  const r = a.re
  return (
    <Section id="engenharia-reversa" eyebrow="Fase 1" title={r.title} intro={r.intro}>
      <div className="overflow-hidden rounded-2xl border border-line bg-panel/70">
        <dl className="divide-y divide-line-soft">
          {r.rows.map(([q, ans]) => (
            <div key={q} className="grid gap-2 px-5 py-4 sm:px-6 md:grid-cols-[18rem_1fr] md:gap-6">
              <dt className="font-medium text-ink">{q}</dt>
              <dd className="text-sm leading-relaxed text-ink-2">
                <Inline text={ans} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-line px-5 py-3 font-mono text-[11px] text-muted/80 sm:px-6">fonte: {r.source}</p>
      </div>
    </Section>
  )
}

function PhaseItems() {
  return (
    <Section id="fases-itens" eyebrow="Estado item a item" title="As fases 1–4, item por item" intro="A Fase 0 está aqui também, porque dois itens dela continuam abertos.">
      <div className="space-y-6">
        {a.phaseItems.map((block) => (
          <div key={block.phase} className="overflow-hidden rounded-2xl border border-line bg-panel/70">
            <div className="flex items-baseline gap-3 border-b border-line px-5 py-4 sm:px-6">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{block.phase}</span>
              <h3 className="text-lg font-semibold tracking-tight">{block.title}</h3>
            </div>
            <ul className="divide-y divide-line-soft">
              {block.items.map((it) => (
                <li key={it.code} className="grid gap-2 px-5 py-4 sm:px-6 md:grid-cols-[5rem_1fr_auto] md:items-start md:gap-5">
                  <span className="font-mono text-sm text-muted">{it.code}</span>
                  <div>
                    <p className="font-medium text-ink">
                      <Inline text={it.title} />
                    </p>
                    {it.text && (
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        <Inline text={it.text} />
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    <StatusBadge status={it.status} />
                    {it.evidence && <EvidenceBadge kind={it.evidence} />}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Results() {
  const r = a.results
  return (
    <Section id="resultados" eyebrow="A/B" title={r.title} intro={r.intro}>
      <div className="space-y-6">
        {r.tables.map((t) => (
          <DataTableView key={t.id} table={t} />
        ))}
      </div>
    </Section>
  )
}

function Phase2() {
  const p = a.phase2Design
  return (
    <Section id="fase2" eyebrow="Fase 2" title={p.title} intro={p.intro}>
      <TableAsCards table={p.table} />
      <Card className="mt-4 border-amber-300/30 bg-amber-300/[0.04]">
        <p className="text-sm leading-relaxed text-ink-2">
          <Inline text={p.honestLimit} />
        </p>
      </Card>
    </Section>
  )
}

function Phase3() {
  const p = a.phase3Design
  return (
    <Section id="fase3" eyebrow="Fase 3" title={p.title}>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          {p.paragraphs.map((t, i) => (
            <p key={i} className="text-pretty text-[15px] leading-relaxed text-ink-2">
              <Inline text={t} />
            </p>
          ))}
          <div>
            <h3 className="mb-3 mt-6 font-semibold tracking-tight">Ordem</h3>
            <ol className="flex flex-wrap gap-2">
              {p.steps.map((s, i) => (
                <li key={s} className="rounded-full border border-line bg-panel px-3 py-1.5 text-sm text-ink-2">
                  <span className="mr-1.5 font-mono text-xs text-muted">{i + 1}</span>
                  <Inline text={s} />
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="space-y-4">
          <Card className="border-dashed border-amber-300/40">
            <div className="flex items-start justify-between gap-3">
              <p className="num text-4xl font-semibold tracking-tight text-amber-100">{p.estimate.value}</p>
              <EvidenceBadge kind={p.estimate.evidence} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-2">{p.estimate.text}</p>
            <p className="mt-3 font-mono text-[11px] text-amber-200/80">{p.estimate.level}</p>
          </Card>
          <Card>
            <h3 className="mb-3 font-semibold tracking-tight">Riscos</h3>
            <BulletList items={p.risks} tone="muted" />
          </Card>
        </div>
      </div>
      <p className="mt-4 font-mono text-[11px] text-muted/80">fonte: {p.source}</p>
    </Section>
  )
}

function Protocol() {
  const p = a.protocol
  return (
    <Section id="protocolo" eyebrow="Como medimos" title={p.title}>
      <Card>
        <BulletList items={p.items} />
        <p className="mt-5 font-mono text-[11px] text-muted/80">fonte: {p.source}</p>
      </Card>
      <Card className="mt-5">
        <h3 className="text-base font-semibold text-ink">{p.download.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          <Inline text={p.download.text} />
        </p>
        <a
          href={`${import.meta.env.BASE_URL}${p.download.file}`}
          download
          className="group mt-5 inline-flex min-h-11 items-center justify-center gap-2.5 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink shadow-lg shadow-accent/20 transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-[0.98]"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {p.download.label}
        </a>
      </Card>
    </Section>
  )
}

function Conventions() {
  const c = a.conventions
  return (
    <Section id="convencoes" eyebrow="Vocabulário do repositório" title={c.title}>
      <dl className="grid gap-4 sm:grid-cols-2">
        {c.items.map((it) => (
          <Card key={it.term}>
            <dt className="font-semibold tracking-tight">
              <Inline text={it.term} />
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted">
              <Inline text={it.text} />
            </dd>
          </Card>
        ))}
      </dl>
    </Section>
  )
}

function Contributing() {
  const c = a.contributing
  return (
    <Section id="contribuir" eyebrow="Branches, PRs e merge" title={c.title} intro={c.intro}>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-semibold tracking-tight">Regras</h3>
          <BulletList items={c.rules} />
        </Card>
        <Card>
          <h3 className="mb-4 font-semibold tracking-tight">
            <Inline text="Nenhum merge na `main` sem" />
          </h3>
          <ol className="space-y-2.5">
            {c.mergeChecklist.map((m, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-accent/40 font-mono text-[11px] text-accent">
                  {i + 1}
                </span>
                <span>
                  <Inline text={m} />
                </span>
              </li>
            ))}
          </ol>
        </Card>
      </div>
      <Card className="mt-4">
        <h3 className="mb-4 font-semibold tracking-tight">Prefixos de branch</h3>
        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.branches.map(([k, v]) => (
            <div key={k} className="flex items-baseline gap-3">
              <dt className="w-16 shrink-0">
                <Inline text={k} />
              </dt>
              <dd className="text-sm text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>
      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <DiscordButton href={prd.links.discord} label="Combinar uma tarefa no Discord" />
        <p className="text-sm text-muted">O acesso ao repositório privado é combinado lá.</p>
      </div>
    </Section>
  )
}

function Risks() {
  const r = a.risks
  return (
    <Section id="riscos" eyebrow="Honestidade" title={r.title}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {r.items.map((it) => (
          <li key={it.title}>
            <Card className="h-full">
              <h3 className="font-semibold tracking-tight">{it.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{it.text}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  )
}
