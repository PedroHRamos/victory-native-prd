import { prd } from '../content/prd'
import { ConsoleDiagram, PcDiagram } from './MemoryDiagram'
import {
  BulletList,
  Card,
  DiscordButton,
  EvidenceBadge,
  Inline,
  Section,
  StatCard,
  StatusBadge,
  statusStyle,
} from './ui'

const o = prd.overview

export function Overview({ onGoAdvanced }: { onGoAdvanced: () => void }) {
  return (
    <>
      <Hero onGoAdvanced={onGoAdvanced} />
      <div className="wrap">
        <Problem />
        <Truths />
        <OneCopy />
        <Goals />
        <Fidelity />
        <Status />
        <Stages />
        <Method />
        <Community />
        <Glossary />
      </div>
    </>
  )
}

function Hero({ onGoAdvanced }: { onGoAdvanced: () => void }) {
  const fps = o.status.stats[0]
  return (
    <header className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />
      <div className="wrap relative grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:pb-20">
        <div className="enter">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-accent">{o.hero.eyebrow}</p>
          <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            {o.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2">
            <Inline text={o.hero.lead} />
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <DiscordButton href={prd.links.discord} label={prd.links.discordLabel} size="lg" />
            <button
              type="button"
              onClick={onGoAdvanced}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-panel px-5 py-3 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 active:translate-y-0 active:scale-[0.98]"
            >
              Ver os detalhes técnicos
              <span aria-hidden>→</span>
            </button>
          </div>
          <p className="mt-8 max-w-2xl rounded-xl border border-line-soft bg-panel/60 px-4 py-3 text-sm leading-relaxed text-muted">
            <Inline text={prd.legalNotice} />
          </p>
        </div>

        <div className="enter enter-2">
          <Card className="relative">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-muted">{fps.label}</p>
              <EvidenceBadge kind={fps.evidence} />
            </div>
            <p className="num mt-3 flex items-baseline gap-2">
              <span className="text-6xl font-semibold tracking-tight text-ink">{fps.value}</span>
              <span className="text-lg text-muted">{fps.unit}</span>
            </p>
            <FpsTrack />
            <p className="mt-5 text-sm leading-relaxed text-ink-2">{o.oneLiner}</p>
          </Card>
        </div>
      </div>
    </header>
  )
}

/** Régua de fps: hoje × metas. Escala fixa de 0 a 30 fps. */
function FpsTrack() {
  const marks = [
    { at: 15.5, label: 'hoje', cls: 'bg-ink', text: 'text-ink' },
    { at: 30, label: '30 · travados', cls: 'bg-accent', text: 'text-accent' },
  ]
  return (
    <div className="mt-6" aria-label="Hoje cerca de 15 a 16 fps; meta de 30 fps reais travados">
      <div className="relative h-2 rounded-full bg-panel-2">
        <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent/30 to-accent/70" style={{ width: `${(15.5 / 30) * 100}%` }} />
        {marks.map((m) => (
          <span
            key={m.label}
            className={`absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-panel ${m.cls}`}
            style={{ left: `${(m.at / 30) * 100}%` }}
          />
        ))}
      </div>
      <div className="relative mt-3 h-4 text-[11px]">
        <span className="absolute left-0 text-muted">0</span>
        <span className="absolute -translate-x-1/2 text-ink-2" style={{ left: `${(15.5 / 30) * 100}%` }}>
          hoje
        </span>
        <span className="absolute right-0 text-accent">30 fps</span>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted">
        <span>meta: 30 fps reais, travados, sem frame generation como muleta</span>
        <EvidenceBadge kind="meta" />
      </div>
    </div>
  )
}

function Problem() {
  const p = o.problem
  return (
    <Section id="problema" eyebrow="O problema" title={p.title}>
      <div className="grid gap-x-12 gap-y-4 md:grid-cols-2">
        {p.paragraphs.map((t, i) => (
          <p key={i} className="text-pretty text-[17px] leading-relaxed text-ink-2">
            <Inline text={t} />
          </p>
        ))}
      </div>
      <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
        <ConsoleDiagram title={p.console.label} caption={p.console.caption} />
        <PcDiagram title={p.pc.label} caption={p.pc.caption} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {p.facts.map((f) => (
          <Card key={f.value}>
            <div className="flex items-start justify-between gap-3">
              <p className="num text-3xl font-semibold tracking-tight text-ink">{f.value}</p>
              <EvidenceBadge kind={f.evidence} />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{f.text}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}

function Truths() {
  const t = o.truths
  return (
    <Section id="verdades" eyebrow="A raiz do custo" title={t.title} intro={t.intro}>
      <ol className="grid gap-4 lg:grid-cols-3">
        {t.items.map((it) => (
          <li key={it.n}>
            <Card className="flex h-full flex-col">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 font-mono text-sm text-accent">
                  {it.n}
                </span>
                <h3 className="font-semibold leading-snug tracking-tight">{it.title}</h3>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{it.text}</p>
              <div className="mt-auto border-t border-line pt-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="num text-2xl font-semibold tracking-tight text-amber-100">{it.cost}</span>
                  <EvidenceBadge kind="medido" />
                </div>
                <p className="mt-1 text-xs text-muted">{it.costLabel}</p>
              </div>
            </Card>
          </li>
        ))}
      </ol>
      <Card className="mt-4">
        <p className="text-[15px] leading-relaxed text-ink-2">
          <Inline text={t.conclusion} />
        </p>
        <p className="mt-3 font-mono text-[11px] text-muted/80">fonte: {t.source}</p>
      </Card>
    </Section>
  )
}

function OneCopy() {
  const c = o.oneCopy
  return (
    <Section id="uma-copia" eyebrow="A memória no Porto" title={c.title}>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div className="space-y-4">
          {c.paragraphs.map((t, i) => (
            <p key={i} className="text-pretty text-[17px] leading-relaxed text-ink-2">
              <Inline text={t} />
            </p>
          ))}
        </div>
        <div className="overflow-hidden rounded-2xl border border-line bg-panel/70">
          <ul className="divide-y divide-line-soft">
            {c.rows.map((r) => (
              <li key={r.value} className="flex items-start gap-4 px-5 py-4">
                <span className="num w-28 shrink-0 text-lg font-semibold tracking-tight text-ink">{r.value}</span>
                <span className="flex-1 text-sm leading-relaxed text-ink-2">{r.label}</span>
                {r.evidence && <EvidenceBadge kind={r.evidence} />}
              </li>
            ))}
          </ul>
          <p className="border-t border-line px-5 py-3 font-mono text-[11px] text-muted/80">fonte: {c.source}</p>
        </div>
      </div>
    </Section>
  )
}

function Fidelity() {
  const f = o.fidelity
  return (
    <section id="fidelidade" className="pb-4">
      <div className="relative overflow-hidden rounded-3xl border border-sky-300/25 bg-gradient-to-br from-sky-400/10 via-panel to-panel p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-200">{f.eyebrow}</p>
          <EvidenceBadge kind={f.evidence} />
        </div>
        <h3 className="mt-3 max-w-3xl text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{f.title}</h3>
        <div className="mt-6 grid gap-x-12 gap-y-4 md:grid-cols-2">
          {f.paragraphs.map((t, i) => (
            <p key={i} className="text-pretty text-[16px] leading-relaxed text-ink-2">
              <Inline text={t} />
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

function Goals() {
  const g = o.goals
  return (
    <Section id="meta" eyebrow="Para onde vamos" title={g.title} intro={g.intro}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {g.items.map((it, i) => (
          <Card key={it.horizon} className="relative overflow-hidden">
            <span className="absolute right-5 top-5 font-mono text-xs text-muted">0{i + 1}</span>
            <p className="text-sm text-muted">{it.horizon}</p>
            <p className="num mt-3 text-3xl font-semibold tracking-tight text-accent">{it.value}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
              <Inline text={it.text} />
            </p>
            <div className="mt-4">
              <EvidenceBadge kind="meta" />
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}

function Status() {
  const s = o.status
  const groups = [
    { ...s.done, status: 'concluido' as const },
    { ...s.doing, status: 'andamento' as const },
    { ...s.paused, status: 'pausado' as const },
    { ...s.learned, status: 'descartado' as const },
  ]
  return (
    <Section
      id="estado"
      eyebrow="Estado atual"
      title={s.title}
      intro={s.intro}
    >
      <Card className="mb-6 border-accent/35 bg-accent/[0.04]">
        <h3 className="mb-4 text-lg font-semibold tracking-tight">{s.changes.title}</h3>
        <BulletList items={s.changes.items} />
      </Card>
      <dl className="mb-6 grid gap-x-6 gap-y-2 rounded-2xl border border-line-soft px-5 py-4 text-xs text-muted sm:grid-cols-2">
        {prd.evidenceLegend.map((e) => (
          <div key={e.kind} className="flex items-center gap-3">
            <dt className="w-32 shrink-0">
              <EvidenceBadge kind={e.kind} />
            </dt>
            <dd>{e.text}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {s.stats.map((st) => (
          <StatCard key={st.label} stat={st} />
        ))}
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {groups.map((g) => (
          <Card key={g.title}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight">{g.title}</h3>
              <StatusBadge status={g.status} />
            </div>
            <BulletList items={g.items} tone={g.status === 'descartado' || g.status === 'pausado' ? 'muted' : 'accent'} />
          </Card>
        ))}
      </div>
    </Section>
  )
}

function Stages() {
  const p = o.stages
  return (
    <Section id="etapas" eyebrow="Linha do tempo" title={p.title} intro={p.intro}>
      <ol className="relative grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <span className="absolute left-[19px] top-4 bottom-4 w-px bg-line sm:hidden" aria-hidden />
        {p.items.map((ph) => {
          const st = statusStyle[ph.status]
          const active = ph.status === 'andamento'
          return (
            <li key={ph.id} className="relative flex gap-4 sm:flex-col sm:gap-3">
              <span
                className={`relative z-10 mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border font-mono text-xs ${
                  active ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-panel text-ink-2'
                }`}
              >
                {ph.name.replace('Etapa ', '')}
              </span>
              <Card className={`flex-1 ${active ? 'border-accent/40' : ''}`}>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{ph.name}</p>
                  <span className={`inline-flex items-center gap-1.5 text-xs ${st.cls.split(' ')[0]}`}>
                    <span className={`size-1.5 rounded-full ${st.dot}`} aria-hidden />
                    {st.label}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight">{ph.title}</h3>
                <p className="mt-2 text-sm italic text-accent/90">{ph.plain}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{ph.summary}</p>
              </Card>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

function Method() {
  const m = o.method
  return (
    <Section id="metodo" eyebrow="Método" title={m.title} intro={m.intro}>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {m.steps.map((s, i) => (
          <li key={s.title}>
            <Card className="h-full">
              <div className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-lg bg-accent/10 font-mono text-sm text-accent">
                  {i + 1}
                </span>
                <h3 className="font-semibold tracking-tight">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                <Inline text={s.text} />
              </p>
            </Card>
          </li>
        ))}
      </ol>
      <Card className="mt-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-6">
          <h3 className="shrink-0 font-semibold tracking-tight">{o.team.title}</h3>
          <p className="text-sm leading-relaxed text-ink-2">{o.team.text}</p>
        </div>
      </Card>
    </Section>
  )
}

function Community() {
  const c = o.community
  return (
    <Section id="comunidade" eyebrow="Comunidade" title={c.title}>
      <div className="relative overflow-hidden rounded-3xl border border-[#5865f2]/30 bg-gradient-to-br from-[#5865f2]/15 via-panel to-panel p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="text-pretty text-lg leading-relaxed text-ink-2">{c.intro}</p>
            <div className="mt-6">
              <DiscordButton href={prd.links.discord} label={prd.links.discordLabel} size="lg" />
            </div>
            <p className="mt-3 break-all font-mono text-xs text-muted">{prd.links.discord.replace('https://', '')}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {c.ways.map((w) => (
              <li key={w.title} className="rounded-2xl border border-line bg-void/50 p-4">
                <h3 className="font-semibold tracking-tight">{w.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function Glossary() {
  const g = o.glossary
  return (
    <Section id="glossario" eyebrow="Para não se perder" title={g.title}>
      <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {g.items.map((it) => (
          <div key={it.term} className="border-l border-line pl-4">
            <dt className="font-semibold tracking-tight text-ink">{it.term}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{it.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
