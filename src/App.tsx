import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { prd } from './content/prd'
import { Advanced } from './components/Advanced'
import { Overview } from './components/Overview'
import { DiscordButton, Inline, formatDate } from './components/ui'

type Tab = 'visao' | 'avancado'
const tabs: { id: Tab; label: string; hint: string }[] = [
  { id: 'visao', label: 'Visão geral', hint: 'para todos' },
  { id: 'avancado', label: 'Avançado', hint: 'para quem desenvolve' },
]

function tabFromHash(): Tab {
  return window.location.hash === '#avancado' ? 'avancado' : 'visao'
}

export default function App() {
  const [tab, setTab] = useState<Tab>(tabFromHash)
  const refs = useRef<Record<Tab, HTMLButtonElement | null>>({ visao: null, avancado: null })

  useEffect(() => {
    const onHash = () => setTab(tabFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const select = useCallback((next: Tab, focus = false) => {
    setTab(next)
    const url = next === 'avancado' ? '#avancado' : window.location.pathname + window.location.search
    window.history.replaceState(null, '', url)
    window.scrollTo({ top: 0 })
    if (focus) refs.current[next]?.focus()
  }, [])

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const idx = tabs.findIndex((t) => t.id === tab)
    let n = idx
    if (e.key === 'ArrowRight') n = (idx + 1) % tabs.length
    if (e.key === 'ArrowLeft') n = (idx - 1 + tabs.length) % tabs.length
    if (e.key === 'Home') n = 0
    if (e.key === 'End') n = tabs.length - 1
    select(tabs[n].id, true)
  }

  const updated = formatDate(prd.meta.updatedAt)

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-accent px-4 py-2 font-semibold text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>

      <div className="border-b border-line-soft bg-panel/60 text-xs text-muted">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
          <p>
            Atualizado em <time dateTime={prd.meta.updatedAt} className="font-medium text-ink-2">{updated}</time>
            <span className="hidden md:inline"> · <Inline text={prd.meta.updateNote} /></span>
          </p>
          <a
            href={prd.links.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink-2 underline decoration-[#5865f2] decoration-2 underline-offset-4 transition hover:text-ink"
          >
            Comunidade no Discord ↗
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line-soft bg-void/85 backdrop-blur-md">
        <div className="wrap flex h-16 items-center gap-3 sm:gap-4">
          <a
            href="./"
            onClick={(e) => {
              e.preventDefault()
              select('visao')
            }}
            className="flex shrink-0 items-center gap-2.5"
          >
            <Mark />
            <span className="text-sm font-semibold tracking-tight sm:text-base">{prd.meta.project}</span>
            <span className="hidden rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted sm:inline">
              PRD
            </span>
          </a>

          <div role="tablist" aria-label="Abas do documento" className="ml-auto flex rounded-xl border border-line bg-panel p-1 sm:ml-6">
            {tabs.map((t) => {
              const on = tab === t.id
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    refs.current[t.id] = el
                  }}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls={`painel-${t.id}`}
                  tabIndex={on ? 0 : -1}
                  onKeyDown={onKey}
                  onClick={() => select(t.id)}
                  className={`min-h-9 whitespace-nowrap rounded-lg px-2.5 text-[13px] font-medium transition duration-200 sm:px-4 sm:text-sm ${
                    on ? 'bg-ink text-void shadow-sm' : 'text-muted hover:bg-panel-2 hover:text-ink'
                  }`}
                  title={t.hint}
                >
                  {t.label}
                </button>
              )
            })}
          </div>

          <div className="ml-auto hidden md:block">
            <DiscordButton href={prd.links.discord} label="Discord" size="sm" />
          </div>
        </div>
      </header>

      <main id="conteudo">
        <div
          role="tabpanel"
          id="painel-visao"
          aria-labelledby="tab-visao"
          hidden={tab !== 'visao'}
        >
          {tab === 'visao' && <Overview onGoAdvanced={() => select('avancado')} />}
        </div>
        <div
          role="tabpanel"
          id="painel-avancado"
          aria-labelledby="tab-avancado"
          hidden={tab !== 'avancado'}
        >
          {tab === 'avancado' && <Advanced />}
        </div>
      </main>

      <footer className="mt-10 border-t border-line-soft">
        <div className="wrap grid gap-6 py-10 text-sm text-muted md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-2">
            <p className="font-semibold text-ink">{prd.meta.docTitle}</p>
            <p>
              <Inline text={prd.legalNotice} />
            </p>
            <p>
              Licença do código: {prd.meta.license}. Números medidos na máquina de referência (a máquina A, descrita na aba Avançado).
            </p>
          </div>
          <div className="space-y-3 md:text-right">
            <p>
              Última atualização: <time dateTime={prd.meta.updatedAt} className="text-ink-2">{updated}</time>
            </p>
            <DiscordButton href={prd.links.discord} label={prd.links.discordLabel} size="sm" />
          </div>
        </div>
      </footer>
    </>
  )
}

function Mark() {
  return (
    <svg viewBox="0 0 64 64" className="size-7" aria-hidden>
      <rect width="64" height="64" rx="14" fill="#151a22" stroke="#232b36" />
      <rect x="12" y="18" width="18" height="28" rx="4" fill="none" stroke="#5eead4" strokeWidth="4" />
      <rect x="34" y="18" width="18" height="28" rx="4" fill="#5eead4" opacity=".9" />
    </svg>
  )
}
