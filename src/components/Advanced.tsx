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
  { id: 'abordagem', label: 'Abordagem' },
  { id: 'arquitetura', label: 'Arquitetura' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'engenharia-reversa', label: 'Engenharia reversa' },
  { id: 'memoria', label: 'Memória por intenção' },
  { id: 'nativo', label: 'Recursos e comandos' },
  { id: 'ray-tracing', label: 'Ray tracing' },
  { id: 'como-anda', label: 'Trilhas e etapas' },
  { id: 'trilhas', label: 'Tarefas M · E · V · N' },
  { id: 'portoes', label: 'Portões' },
  { id: 'paralelo', label: 'Começa já e caminho crítico' },
  { id: 'resultados', label: 'Resultados medidos' },
  { id: 'protocolo', label: 'Medição e benchmark' },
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
          Abordagem, arquitetura, números, trilhas, portões e regras do Porto.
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
          <Approach />
          <Architecture />
          <Diagnosis />
          <ReAnswers />
          <Memory />
          <NativeDesign />
          <RayTracing />
          <Workflow />
          <Tracks />
          <Gates />
          <Parallel />
          <Results />
          <Protocol />
          <Conventions />
          <Contributing />
          <Risks />
        </div>
      </div>
    </div>
  )
}

function Approach() {
  const s = a.approach
  return (
    <Section id="abordagem" eyebrow="Decisões tomadas" title={s.title} intro={s.intro}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {s.items.map((it, i) => (
          <li key={it.title}>
            <Card className="h-full">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-semibold tracking-tight">{it.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                <Inline text={it.text} />
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Architecture() {
  const s = a.architecture
  return (
    <Section id="arquitetura" eyebrow="Como funciona" title={s.title} intro={s.intro}>
      <ol className="space-y-3">
        {s.layers.map((l, i) => {
          const hot = l.name === 'Backend nativo'
          const reserve = l.name === 'Reserva'
          return (
            <li key={l.name}>
              <Card
                className={`grid gap-3 md:grid-cols-[14rem_1fr] md:gap-6 ${hot ? 'border-accent/40 bg-accent/[0.04]' : ''} ${reserve ? 'border-dashed' : ''}`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted">{reserve ? '—' : i}</span>
                    <h3 className="font-semibold tracking-tight">{l.name}</h3>
                  </div>
                  <p className={`mt-1.5 font-mono text-xs ${reserve ? 'text-amber-200' : hot ? 'text-accent' : 'text-sky-200'}`}>{l.crate}</p>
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
        <ul className="mt-6 space-y-4">
          {d.profile.bars.map((b) => (
            <li key={b.label} className="grid gap-1.5 sm:grid-cols-[1fr_minmax(0,1fr)_4.5rem] sm:items-center sm:gap-4">
              <span className="text-sm text-ink-2">{b.label}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-panel-2">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-accent-strong/60 to-accent"
                  style={{ width: `${(b.value / max) * 100}%` }}
                />
              </span>
              <span className="num text-sm text-ink sm:text-right">{b.display}</span>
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
    </Section>
  )
}

function ReAnswers() {
  const r = a.re
  return (
    <Section id="engenharia-reversa" eyebrow="Já entregue no victory-native" title={r.title} intro={r.intro}>
      <div className="overflow-hidden rounded-2xl border border-line bg-panel/70">
        <dl className="divide-y divide-line-soft">
          {r.rows.map(([q, ans]) => (
            <div key={q} className="grid gap-2 px-5 py-4 sm:px-6 md:grid-cols-[13rem_1fr] md:gap-6">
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

function Memory() {
  const m = a.memoryDesign
  return (
    <Section id="memoria" eyebrow={m.eyebrow} title={m.title} intro={m.intro}>
      <TableAsCards table={m.table} />
      <Card className="mt-4 border-amber-300/30 bg-amber-300/[0.04]">
        <h3 className="mb-4 font-semibold tracking-tight">{m.rules.title}</h3>
        <BulletList items={m.rules.items} />
      </Card>
    </Section>
  )
}

function NativeDesign() {
  const n = a.nativeDesign
  return (
    <Section id="nativo" eyebrow={n.eyebrow} title={n.title}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {n.items.map((it) => (
          <li key={it.title}>
            <Card className="h-full">
              <h3 className="font-semibold tracking-tight">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                <Inline text={it.text} />
              </p>
            </Card>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-mono text-[11px] text-muted/80">fonte: {n.source}</p>
    </Section>
  )
}

function RayTracing() {
  const r = a.rtDesign
  return (
    <Section id="ray-tracing" eyebrow={r.eyebrow} title={r.title} intro={r.intro}>
      <Card>
        <h3 className="mb-4 font-semibold tracking-tight">{r.today.title}</h3>
        <BulletList items={r.today.items} />
        <p className="mt-4 font-mono text-[11px] text-muted/80">fonte: {r.today.source}</p>
      </Card>
      <Card className="mt-4 border-accent/35 bg-accent/[0.04]">
        <p className="text-[15px] leading-relaxed text-ink-2">
          <Inline text={r.why} />
        </p>
      </Card>
      <Card className="mt-4 border-amber-300/30 bg-amber-300/[0.04]">
        <h3 className="mb-4 font-semibold tracking-tight">{r.fixes.title}</h3>
        <BulletList items={r.fixes.items} />
      </Card>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {r.design.map((d) => (
          <li key={d.title}>
            <Card className="h-full">
              <h3 className="font-semibold tracking-tight">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                <Inline text={d.text} />
              </p>
            </Card>
          </li>
        ))}
      </ul>
      <Card className="mt-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="font-semibold tracking-tight">Metas</h3>
          <EvidenceBadge kind="meta" />
        </div>
        <BulletList items={r.goals} />
        <p className="mt-4 font-mono text-[11px] text-muted/80">fonte: {r.source}</p>
      </Card>
    </Section>
  )
}

function Workflow() {
  const w = a.workflow
  return (
    <Section id="como-anda" eyebrow={w.eyebrow} title={w.title} intro={w.intro}>
      <div className="space-y-6">
        <DataTableView table={w.tracks} />
        <DataTableView table={w.stages} />
      </div>
    </Section>
  )
}

function Tracks() {
  return (
    <Section
      id="trilhas"
      eyebrow="Estado tarefa a tarefa"
      title="As quatro trilhas, tarefa por tarefa"
      intro="O estado de cada tarefa do plano, com o que começa já, de que ela depende e o portão que ela fecha. Embaixo do código, entre parênteses, o ID antigo da v1."
    >
      <div className="space-y-6">
        {a.tracks.map((block) => (
          <div key={block.track} className="overflow-hidden rounded-2xl border border-line bg-panel/70">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line px-5 py-4 sm:px-6">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{block.track}</span>
              <h3 className="text-lg font-semibold tracking-tight">{block.title}</h3>
              <span className="text-xs text-muted">· {block.mode}</span>
            </div>
            <ul className="divide-y divide-line-soft">
              {block.items.map((it) => (
                <li key={it.code} className="grid gap-2 px-5 py-4 sm:px-6 md:grid-cols-[4.5rem_1fr_auto] md:items-start md:gap-5">
                  <div className="font-mono text-sm text-muted">
                    {it.code}
                    {it.v1 && <span className="block text-[10px] text-muted/70">({it.v1})</span>}
                  </div>
                  <div>
                    <p className="font-medium text-ink">
                      <Inline text={it.title} />
                    </p>
                    {it.text && (
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        <Inline text={it.text} />
                      </p>
                    )}
                    {(it.deps || it.gate) && (
                      <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-muted/90">
                        {it.deps && <span>depende de: {it.deps}</span>}
                        {it.gate && <span className="text-sky-200">portão: {it.gate}</span>}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {it.now && (
                      <span className="inline-flex shrink-0 items-center rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                        começa já
                      </span>
                    )}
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

function Gates() {
  const g = a.gates
  return (
    <Section id="portoes" eyebrow="Antes do núcleo" title={g.title} intro={g.intro}>
      <div className="space-y-6">
        <DataTableView table={g.table} />
        <DataTableView table={g.rt} />
      </div>
    </Section>
  )
}

function Chain({ steps, tone = 'accent' }: { steps: string[]; tone?: 'accent' | 'sky' }) {
  const cls = tone === 'accent' ? 'border-accent/40 bg-accent/10 text-accent' : 'border-sky-300/40 bg-sky-400/10 text-sky-200'
  return (
    <ol className="flex flex-wrap items-center gap-2">
      {steps.map((c, i) => (
        <li key={`${c}-${i}`} className="flex items-center gap-2">
          <span className={`rounded-lg border px-2.5 py-1 font-mono text-sm ${cls}`}>{c}</span>
          {i < steps.length - 1 && (
            <span aria-hidden className="text-muted">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

function Parallel() {
  const p = a.parallel
  return (
    <Section id="paralelo" eyebrow="Ordem do trabalho" title={p.title}>
      <DataTableView table={p.startNow} />
      <Card className="mt-4">
        <h3 className="font-semibold tracking-tight">Caminho crítico</h3>
        <p className="mt-1 text-sm text-muted">{p.criticalIntro}</p>
        <ul className="mt-4 space-y-4">
          {p.chains.map((c) => (
            <li key={c.label} className="grid gap-2 md:grid-cols-[8rem_1fr] md:items-center md:gap-4">
              <span className="text-xs font-medium uppercase tracking-wide text-muted">{c.label}</span>
              <Chain steps={c.steps} />
            </li>
          ))}
        </ul>
        <div className="mt-6 border-t border-line pt-4">
          <BulletList items={p.criticalNotes} />
        </div>
      </Card>
      <Card className="mt-4">
        <h3 className="font-semibold tracking-tight">Ray tracing</h3>
        <p className="mt-1 text-sm text-muted">{p.rtIntro}</p>
        <div className="mt-4">
          <Chain steps={p.rt} tone="sky" />
        </div>
      </Card>
      <div className="mt-4 space-y-4">
        <DataTableView table={p.serial} />
        <DataTableView table={p.waits} />
        <DataTableView table={p.fronts} />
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

function Protocol() {
  const p = a.protocol
  return (
    <Section id="protocolo" eyebrow="Como medimos" title={p.title}>
      <Card>
        <BulletList items={p.items} />
        <p className="mt-5 font-mono text-[11px] text-muted/80">fonte: {p.source}</p>
      </Card>
      <Card className="mt-5">
        <h3 className="mb-4 font-semibold tracking-tight">{p.machines.title}</h3>
        <dl className="grid gap-4 sm:grid-cols-2">
          {p.machines.items.map((m) => (
            <div key={m.name} className="rounded-xl border border-line bg-void/40 p-4">
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{m.name}</dt>
              <dd className="mt-1.5">
                <p className="font-medium text-ink">{m.spec}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{m.role}</p>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-ink-2">{p.machines.note}</p>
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
              <dt className="w-20 shrink-0">
                <Inline text={k} />
              </dt>
              <dd className="text-sm text-muted">
                <Inline text={v} />
              </dd>
            </div>
          ))}
        </dl>
      </Card>
      <div className="mt-4">
        <DataTableView table={c.prClasses} />
      </div>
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
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                <Inline text={it.text} />
              </p>
            </Card>
          </li>
        ))}
      </ul>
      <Card className="mt-4 border-rose-400/25">
        <h3 className="mb-4 font-semibold tracking-tight">{r.dont.title}</h3>
        <BulletList items={r.dont.items} tone="muted" />
      </Card>
    </Section>
  )
}
