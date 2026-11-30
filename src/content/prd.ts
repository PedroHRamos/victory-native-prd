/**
 * PRD do Porto (o port nativo nascido do victory-native) — TODO o texto e os números da página
 * moram aqui.
 *
 * Como atualizar depois de cada PR mergeado que muda resultado, estado de fase ou plano:
 *  1. Mude `meta.updatedAt` (AAAA-MM-DD) e `meta.updateNote`, citando o PR.
 *  2. Atualize o `status` dos itens em `overview.phases` e em `advanced.phaseItems`.
 *  3. Números novos: ponha o valor, a evidência (`medido`, `estimado`, `nao-validado` ou `meta`)
 *     e a fonte (documento e log). Número sem fonte nos documentos não entra. Estimativa aparece
 *     como estimativa; resultado não validado não entra como resultado.
 *
 * Formatação dentro dos textos: **negrito** e `código`. Nada mais.
 *
 * Regras do que NÃO entra aqui: nada que ajude a obter o jogo (links, nomes de release, pastas),
 * nenhum dado pessoal (emails, usuários, caminhos de máquina), nenhum trecho de código descompilado
 * nem string do executável, nada sob NDA (só o que o PLANO.md já parafraseia), e poucos RVAs.
 */

export type Status =
  | 'concluido'
  | 'andamento'
  | 'validacao'
  | 'planejado'
  | 'pausado'
  | 'descartado'

export type Evidence = 'medido' | 'estimado' | 'nao-validado' | 'meta'

export interface Stat {
  label: string
  value: string
  unit?: string
  detail: string
  evidence: Evidence
  source?: string
}

export interface DataTable {
  id: string
  title: string
  intro?: string
  evidence: Evidence
  columns: string[]
  /** 'r' alinha números à direita */
  align?: ('l' | 'r')[]
  rows: string[][]
  notes?: string[]
  source: string
}

export interface Phase {
  id: string
  name: string
  title: string
  status: Status
  summary: string
  /** linha curta para leigos */
  plain: string
}

export interface PhaseItem {
  code: string
  title: string
  status: Status
  text: string
  evidence?: Evidence
}

export interface PhaseBlock {
  phase: string
  title: string
  /** sequencial / paralela, como no plano */
  mode: string
  items: PhaseItem[]
}

// ---------------------------------------------------------------------------------------------

export const prd = {
  meta: {
    project: 'Porto',
    docTitle: 'PRD — Porto, o port nativo',
    updatedAt: '2026-11-30',
    updateNote:
      'Ray tracing por hardware entrou no plano (Fase 8); 2.1 mergeado (PR #8 do victory-native).',
    license: 'GPL-3.0 (como o VIctory)',
  },

  links: {
    discord: 'https://discord.gg/YefQaJUK4x',
    discordLabel: 'Entrar no Discord',
  },

  legalNotice:
    'O projeto **não distribui o jogo** nem nenhum arquivo dele, nem executável modificado, e não tem ligação com o desenvolvedor ou a editora. Para rodar, cada pessoa precisa da **sua própria cópia**. Os repositórios são privados: quem quer contribuir entra pelo Discord.',

  evidenceLegend: [
    { kind: 'medido' as Evidence, text: 'saiu de um run medido no jogo, com log' },
    { kind: 'estimado' as Evidence, text: 'conta feita a partir de contadores medidos; ainda não implementado' },
    { kind: 'nao-validado' as Evidence, text: 'medido, mas falta validação (pares, guarda ou folha de capturas)' },
    { kind: 'meta' as Evidence, text: 'objetivo; não é promessa nem tem data' },
  ],

  // =============================================================================================
  // ABA 1 — VISÃO GERAL
  // =============================================================================================
  overview: {
    hero: {
      eyebrow: 'Documento de produto · atualizado a cada PR que muda o plano',
      title: 'Um jogo de console rodando nativo no PC, sem fingir que o PC é um console.',
      lead:
        'O **Porto** é o port nativo da build de Xbox Series de um jogo de mundo aberto, a partir dos arquivos que cada pessoa já tem. Ele nasce do victory-native (fork do VIctory, GPL-3.0, em Rust e D3D12) e troca a emulação por um **backend nativo**: o motor do jogo passa a falar direto com o PC.',
    },

    oneLiner:
      'O código do jogo já roda direto na CPU do PC. O que pesa é a camada que finge, desenho a desenho, que o PC tem a memória única do console. O Porto engancha as funções do próprio motor e faz o trabalho do jeito do PC.',

    problem: {
      title: 'Por que um jogo de console pesa tanto no PC',
      paragraphs: [
        'No console, o processador e a placa de vídeo usam **a mesma memória**. É como duas pessoas trabalhando na mesma mesa: o que uma escreve, a outra já vê.',
        'No PC são **duas mesas em salas diferentes**: a RAM, do processador, e a VRAM, da placa de vídeo, ligadas por um corredor. O jogo foi escrito achando que existe uma mesa só.',
        'Para ele funcionar, a camada de emulação vira um carregador: **vigia** o que muda numa mesa, **leva cópias** pelo corredor nos dois sentidos e, a cada desenho, **confere** se cada referência ainda vale.',
        'Esse trabalho de carregador é o peso. O código do próprio jogo é só **~30–35 % da CPU** do processo, e o custo cresce em linha reta com o número de desenhos da cena.',
      ],
      console: {
        label: 'Console',
        caption: 'uma memória para CPU e GPU',
      },
      pc: {
        label: 'PC (hoje, emulando)',
        caption: 'RAM e VRAM separadas; a camada copia entre elas',
      },
      facts: [
        { value: '~75 MB', text: 'copiados para a placa a cada frame (no console: zero)', evidence: 'medido' as Evidence },
        { value: '~27 ms', text: 'por frame de trabalho em cópias, para a placa e de volta', evidence: 'medido' as Evidence },
        { value: '~8–12 fps', text: 'no centro da cidade (10–12 mil desenhos; relato + escala medida); ~15–16 na cena de referência', evidence: 'medido' as Evidence },
      ],
    },

    truths: {
      title: 'As três verdades do console',
      intro:
        'No console, três coisas são verdade ao mesmo tempo. Na emulação, cada um dos ~15 encaixes de cada desenho paga por cada uma delas. O custo ao lado é a soma por frame nos 4 workers da tradução.',
      items: [
        {
          n: '1',
          title: 'A ficha da textura é o próprio dado do hardware',
          text: 'O jogo escreve os bytes que dizem à placa onde está cada textura e como lê-la, e pronto: não há driver no meio. No PC essa ficha (o descritor) é um objeto do driver, que precisa ser criado.',
          cost: '36,6 ms',
          costLabel: 'montando fichas a cada desenho',
        },
        {
          n: '2',
          title: 'O endereço da CPU é o endereço da GPU',
          text: 'Processador e placa enxergam a mesma memória no mesmo endereço. No PC a placa tem memória própria, então a camada precisa conferir se a cópia dela está em dia.',
          cost: '22,5 ms',
          costLabel: 'conferindo se a cópia na placa está em dia',
        },
        {
          n: '3',
          title: 'Não há nada para manter vivo',
          text: 'A memória simplesmente existe, e o próprio jogo espera a placa terminar antes de soltar algo. No PC um recurso pode morrer no meio do caminho, então a camada segura cada um enquanto a lista roda.',
          cost: '30,5 ms',
          costLabel: 'segurando recursos vivos, com trava',
        },
      ],
      conclusion:
        'Mais um fato decisivo: os 32 bytes que o jogo copia para as tabelas **não são descritores de hardware**, e sim registros da nossa camada. Por isso copiar bytes do console para a placa do PC nunca foi uma opção. **O caminho é o motor criar recursos e descritores de PC de verdade**, uma vez, e não a cada desenho.',
      source: 'PLANO.md §1.3 e §2 (sonda F3.0)',
    },

    oneCopy: {
      title: 'Memória: uma cópia só',
      paragraphs: [
        'Hoje cada byte existe **duas ou três vezes**. O jogo exige ponteiros de CPU nos endereços que pediu, então recebe páginas da RAM. A placa não usa essas páginas na velocidade dela; a camada mantém cópias (uma na memória do sistema que a placa enxerga, outra na VRAM) e copia de volta o que a placa escreve.',
        'No Porto, **cada pedaço de memória mora num lugar só**, escolhido por quem usa: o que só a placa usa vai para a VRAM, sem página na RAM; o que o jogo só escreve e a placa lê fica num lugar que os dois enxergam, sem cópia; o que o processador lê fica na RAM, usado no lugar.',
      ],
      rows: [
        { value: '~26,5–27 GB', label: 'RAM privada do processo hoje (jogo + cópias nossas)', evidence: 'medido' as Evidence },
        { value: '~5,9 GB', label: 'dela são texturas que também estão na VRAM', evidence: 'medido' as Evidence },
        { value: '~9 GB', label: 'dela são cópias que a placa lê pelo barramento', evidence: 'medido' as Evidence },
        { value: '~8–8,6 GB', label: 'o que o console (Series S) dá ao jogo, pela documentação', evidence: undefined as Evidence | undefined },
        { value: '~10–13 GB', label: 'alvo de RAM privada no Porto, a medir passo a passo', evidence: 'estimado' as Evidence },
      ],
      source: 'PLANO.md §6',
    },

    goals: {
      title: 'A meta',
      intro: 'Nenhuma tem data: cada passo só conta depois de medido.',
      items: [
        {
          horizon: 'O objetivo',
          value: 'Nativo',
          text: 'o jogo rodar **nativo no PC**: sem emular a memória unificada do console e sem tradução a cada desenho.',
        },
        {
          horizon: 'Hardware',
          value: 'Qualquer GPU',
          text: 'AMD, NVIDIA ou Intel. Recurso exclusivo de um fabricante só como acelerador opcional, nunca como requisito. PCs menores (16 GB de RAM com placa de 8 GB, e placas de 6 GB) provados em máquinas de verdade.',
        },
        {
          horizon: 'Ritmo',
          value: '30 fps travados',
          text: 'reais, a 33,3 ms por frame. O jogo é feito para 30 e a física depende disso.',
        },
        {
          horizon: 'Por cima, opcional',
          value: 'FG · upscalers',
          text: 'frame generation (FSR 4, DLSS), upscalers, Reflex e Anti-Lag 2 são extras. **Nunca a muleta para chegar aos 30.**',
        },
      ],
    },

    fidelity: {
      eyebrow: 'No fim',
      title: 'A imagem do console, com ray tracing por hardware',
      paragraphs: [
        'O jogo calcula raios de luz para saber o que está na **sombra**, como a **luz rebate** de uma superfície para outra e o que aparece nos **reflexos**. Na emulação de hoje isso fica desligado por padrão: a luz vaza, a luz indireta vira uma aproximação e os reflexos mostram o céu.',
        'A meta é a fidelidade gráfica do console: sombras, luz indireta e reflexos calculados nos **núcleos de ray tracing da placa** (os RT cores, em AMD RDNA2 ou mais nova, NVIDIA RTX e Intel Arc), **a 30 fps estáveis**. O modo sem ray tracing, com a luz indireta aproximada, fica só como modo de desempenho mínimo para placas fracas.',
      ],
      evidence: 'meta' as Evidence,
    },

    status: {
      title: 'Em que pé estamos',
      intro:
        'Números da cena de referência (o personagem andando em círculos na rua, a partir de um save fixo) na máquina de referência, ainda pela emulação do victory-native. Cada cartão diz se o número é medido ou estimado.',
      changes: {
        title: 'O que mudou desde a última versão',
        items: [
          '**Nasceu o Porto:** repositório novo e privado, com o plano inteiro em fases de 0 a 7. O victory-native fica como referência, com as medições e a engenharia reversa.',
          '**Ray tracing por hardware entrou no plano** (Fase 8): a fidelidade gráfica do console virou meta, com sombras, luz indireta e reflexos nos RT cores da placa.',
          '**2.1 mergeado** (PR #8 do victory-native): os buffers que só os shaders escrevem ficam na placa. Cópia de volta de 5 para 0,6 MB por frame, **+1 a +1,5 fps**.',
          '**Cortes na tradução por draw encerrados:** um dia inteiro de cortes ficou dentro do ruído. Paramos de otimizar a emulação; o ganho vem de mudar o modelo.',
          '**A engenharia reversa entregou** a camada de dispositivo do motor, os recursos, os descritores e o mapa da memória.',
        ],
      },
      stats: [
        {
          label: 'fps hoje na cena de referência',
          value: '~15–16',
          unit: 'fps',
          detail: '61–66 ms por frame, na `main` do victory-native com o corte da cauda (D3). Andando reto: ~19–20 fps.',
          evidence: 'medido',
          source: 'PLANO.md §1.1',
        },
        {
          label: 'Frames acima de 100 ms',
          value: '~0,2–1',
          unit: '%',
          detail: 'com o corte da cauda (D3), contra 2–33 % antes. O estado ruim sumiu em ~2.100 s de cena.',
          evidence: 'medido',
          source: 'PLANO.md §1.1 e §1.2',
        },
        {
          label: 'Cópia de volta com o 2.1',
          value: '0,6',
          unit: 'MB/frame',
          detail: 'antes ~5 MB/frame (~11 → ~7 ms). fps +1 a +1,5; tradução −4 a −7 %; RAM igual.',
          evidence: 'medido',
          source: 'PLANO.md §1.2',
        },
        {
          label: 'RAM privada do processo',
          value: '~26,5–27',
          unit: 'GB',
          detail: 'working set ~21 GB. O alvo do Porto é ~10–13 GB; é estimativa, não medição.',
          evidence: 'medido',
          source: 'PLANO.md §1.1 e §6',
        },
      ] as Stat[],
      done: {
        title: 'Já resolvido',
        items: [
          '**Travadas longas contidas (D2/D3):** as chamadas de memória ao Windows ficavam ~20× mais lentas; cortar as chamadas eliminou o estado ruim e tirou ~4 GB de RAM.',
          '**Rastro em volta dos objetos** (um frame antigo congelado na imagem): causa achada e corrigida.',
          '**2.1, pool de buffers só da placa:** validado e mergeado (PR #8 do victory-native).',
          '**Engenharia reversa:** camada de dispositivo, recursos, descritores, memória (13 pools) e streaming mapeados.',
        ],
      },
      doing: {
        title: 'Em andamento',
        items: [
          '**Fase 0 do Porto:** repositório e regras criados; a seguir, importar a base do VIctory com o jogo rodando pela reserva exatamente como hoje.',
          '**Fase 1 (engenharia reversa dirigida):** em boa parte já feita no victory-native; as perguntas que faltam rodam em paralelo.',
        ],
      },
      paused: {
        title: 'Esperando a vez (Fase 6)',
        items: [
          '**Pele que escurece** depois de alguns minutos: causa provável achada, correção escrita, falta validar.',
          '**Crash intermitente na carga:** suspeito principal é um overlay de terceiros injetando trabalho na fila da placa. Teste: 12 cargas curtas sem ele.',
        ],
      },
      learned: {
        title: 'Testado e encerrado',
        items: [
          '**Cortes na tradução por draw** (views únicas, tabela de índices, cache de descritores e outros): corretos, sem ganho.',
          '**Cache em disco das texturas decodificadas:** correto, sem ganho mensurável. A decodificação já custa pouco.',
        ],
      },
    },

    phases: {
      title: 'As fases do Porto',
      intro:
        'Nove fases. Algumas são sequenciais (o caminho crítico), outras correm em paralelo desde já. Nenhuma tem data prometida.',
      items: [
        { id: 'f0', name: 'Fase 0', title: 'Fundação', status: 'andamento', summary: 'Repositório e regras; importar a base do VIctory; medição padrão.', plain: 'Montar a oficina.' },
        { id: 'f1', name: 'Fase 1', title: 'Engenharia reversa dirigida', status: 'andamento', summary: 'Em boa parte feita no victory-native; o resto em paralelo.', plain: 'Entender o motor por dentro.' },
        { id: 'f2', name: 'Fase 2', title: 'Infraestrutura de ganchos', status: 'planejado', summary: 'Trocar funções do motor por funções nossas, com conferência de bytes e modo híbrido.', plain: 'As tomadas onde ligamos o nosso código.' },
        { id: 'f3', name: 'Fase 3', title: 'Memória por intenção', status: 'planejado', summary: 'Uma cópia só de cada coisa. O maior ganho de RAM e o fim das travadas na raiz.', plain: 'Cada coisa na mesa certa.' },
        { id: 'f4', name: 'Fase 4', title: 'Recursos, descritores e comandos nativos', status: 'planejado', summary: 'A espinha: o motor cria recursos de PC e grava comandos direto, passe a passe.', plain: 'O motor falando direto com a placa.' },
        { id: 'f5', name: 'Fase 5', title: 'Frame, 30 fps e recursos de PC', status: 'planejado', summary: 'Ritmo de 30 fps; FSR 4, DLSS, frame generation, Reflex, Anti-Lag 2. Pode começar já.', plain: 'Os extras do PC, por cima.' },
        { id: 'f6', name: 'Fase 6', title: 'Estabilidade e herança', status: 'planejado', summary: 'Crash de carga, pele que escurece, a mesma cena em AMD, NVIDIA e Intel.', plain: 'Fechar os defeitos antigos.' },
        { id: 'f7', name: 'Fase 7', title: 'Ferramenta para o usuário', status: 'planejado', summary: 'Um instalador que confere a cópia de cada um e aplica tudo. Nada do jogo é distribuído.', plain: 'Fácil de rodar na sua máquina.' },
        { id: 'f8', name: 'Fase 8', title: 'Ray tracing por hardware', status: 'planejado', summary: 'Sombras, luz indireta e reflexos nos RT cores. A engenharia reversa e as medições podem começar já; o núcleo depende dos ganchos (Fase 2).', plain: 'A luz do jogo como no console.' },
      ] as Phase[],
    },

    method: {
      title: 'Como estamos trabalhando',
      intro: 'Uma regra atravessa tudo: diferença menor que 5 % é ruído, e "deve melhorar" sem medição não vale.',
      steps: [
        {
          title: 'Engenharia reversa',
          text: 'Perguntas dirigidas ao motor: quem cria cada recurso, quem escreve cada memória, onde o frame é montado. Cada resposta leva nível de evidência A, B ou C.',
        },
        {
          title: 'Medir',
          text: 'Sempre a mesma cena, com o pacote do benchmark, e sempre contra um controle da `main` na mesma máquina.',
        },
        {
          title: 'Mudar um subsistema por vez',
          text: 'Cada parte nativa fica atrás de uma chave desligada; a emulação antiga fica de reserva ao lado, e o jogo roda o tempo todo.',
        },
        {
          title: 'Validar',
          text: 'A/B intercalado com 3 runs de 300 s ou mais por braço, folha de capturas olhada por uma pessoa e um veredito escrito.',
        },
      ],
    },

    team: {
      title: 'Quem faz',
      text:
        'Um mantenedor e colaboradores voluntários da comunidade de uma live (o plano foi escrito para 40+ pessoas com hardware diferente), com agentes de IA ajudando no código, nas sondas e na análise. Merge só pelo mantenedor; agente de IA não aprova o próprio PR.',
    },

    community: {
      title: 'Como ajudar',
      intro:
        'Os repositórios são privados. O caminho para contribuir é o Discord: lá a gente combina quem pega cada tarefa, para duas pessoas não mexerem no mesmo arquivo.',
      ways: [
        { title: 'Engenharia reversa', text: 'Responder perguntas sobre o motor com a sua cópia do jogo, sempre com nível de evidência e sem colar código dele.' },
        { title: 'Rust e gráficos', text: 'Ganchos, modelo do motor, memória e o backend D3D12: a espinha do Porto.' },
        { title: 'Recursos de PC', text: 'FSR 4, DLSS, frame generation, Reflex e Anti-Lag 2, como opcionais.' },
        { title: 'Medição e compatibilidade', text: 'Rodar o benchmark na sua máquina. Quanto mais variado o hardware (CPUs, placas AMD, NVIDIA e Intel, pouca RAM), melhor.' },
      ],
    },

    glossary: {
      title: 'Glossário rápido',
      items: [
        { term: 'fps / frametime', text: 'quadros por segundo / quanto tempo leva cada quadro. 30 fps = 33,3 ms.' },
        { term: 'Nativo', text: 'o motor do jogo fala direto com o PC, sem uma camada fingindo ser o console a cada desenho.' },
        { term: 'Gancho', text: 'trocar, na memória e na hora da carga, uma função do motor por uma nossa. O arquivo do jogo nunca é alterado.' },
        { term: 'Reserva', text: 'a emulação antiga, mantida ao lado enquanto cada parte não fica nativa. Assim o jogo roda o tempo todo.' },
        { term: 'Descritor', text: 'uma "ficha" que diz à placa onde está um recurso e como lê-lo.' },
        { term: 'Cauda', text: 'os quadros muito lentos (acima de 100 ms) que viram travadas, mesmo com a média boa.' },
        { term: 'A/B', text: 'runs alternados com e sem a mudança, na mesma cena, para separar ganho de ruído.' },
        { term: 'Frame generation', text: 'quadros inventados entre os reais. Deixa a imagem mais fluida, mas não conta como desempenho aqui.' },
        { term: 'Ray tracing', text: 'calcular raios de luz para sombras, luz que rebate e reflexos. Por hardware: nos núcleos da placa feitos para isso (RT cores).' },
      ],
    },
  },

  // =============================================================================================
  // ABA 2 — AVANÇADO
  // =============================================================================================
  advanced: {
    intro:
      'Para quem quer desenvolver ou acompanhar a fundo. A fonte é o `PLANO.md` do Porto; as medições e a engenharia reversa vêm do victory-native (`docs/native/`). Números da máquina de referência, na cena de referência, salvo indicação.',

    approach: {
      title: 'Abordagem',
      intro:
        'Um processo só, código do jogo nativo na CPU, e as funções do próprio motor como fronteira. Decisões tomadas; só se reabrem com dado novo.',
      items: [
        {
          title: 'Um processo, nada alterado no disco',
          text: 'O nosso executável lê o do jogo e o carrega na própria memória, fazendo o papel do carregador do Windows. As "DLLs do console" (memória, arquivos, DirectStorage, threads, gráficos) são funções nossas, chamadas no mesmo processo.',
        },
        {
          title: 'Patch em memória primeiro',
          text: 'Na carga, trocamos funções do motor por funções nossas: alocadores, criação de recursos e descritores, flush de estado, draw, dispatch, barreiras, submissão. **Enganchamos onde a lógica é consumida** (o flush antes de cada draw), não onde é produzida.',
        },
        {
          title: 'Executável modificado só se precisar',
          text: 'Se algo só puder ser resolvido mudando código espalhado em muitos lugares, entra um executável modificado **gerado na máquina de cada usuário**. Recompilação completa só se for indispensável: o código já é x86-64 e roda nativo.',
        },
        {
          title: 'Nada do jogo distribuído, nunca',
          text: 'Nem executável, nem executável modificado, nem assets, nem código descompilado. Se um dia distribuirmos algo, será uma ferramenta que cada usuário roda na própria cópia.',
        },
        {
          title: 'Amarrado à build, com conferência',
          text: 'O executável é identificado por hash na carga e cada gancho confere os bytes originais do lugar. Build diferente, ganchos desligados. Assinaturas de bytes reduzem o custo de portar para outra versão.',
        },
        {
          title: 'D3D12 agora, Vulkan depois',
          text: 'O backend nasce em D3D12 padrão (Shader Model 6.6). O Vulkan entra como segundo backend quando valer.',
        },
      ],
    },

    architecture: {
      title: 'Arquitetura',
      intro:
        'Quatro camadas e uma reserva. A reserva é a emulação do VIctory: cada subsistema sai dela quando a folha de capturas bate, e o jogo roda o tempo todo (modo híbrido, uma chave por subsistema).',
      layers: [
        {
          name: 'Base',
          crate: 'reaproveitada do VIctory',
          text: 'carregador (`victory-loader`, `victory-pe`), serviços do sistema (`victory-hle`: arquivos, threads, DirectStorage, memória, rede bloqueada), tradutor de shaders e cache (`victory-shader`, `victory-pipeline`), formatos (`victory-formats`), identidades da build (`victory-game`). Cópia com atribuição, GPL-3.0.',
        },
        {
          name: 'Ganchos',
          crate: 'nova',
          text: 'tabela declarativa de funções do motor (endereço, bytes esperados, convenção de chamada, a nossa versão, chave por subsistema); conferência na carga; trampolim para a original; telemetria por gancho.',
        },
        {
          name: 'Modelo do motor',
          crate: 'nova',
          text: 'as estruturas do motor em Rust, só os campos que usamos (objeto de recurso, contexto por thread, registro de descritor, pedaço do anel), com offsets por build vindos da engenharia reversa.',
        },
        {
          name: 'Backend nativo',
          crate: 'nova · o "motor novo"',
          text: 'memória por intenção; recursos e descritores de PC; gravador de comandos a partir do flush, draw e dispatch do motor; barreiras de verdade; filas e fences; apresentação a 30 fps; upscalers e frame generation; ray tracing por hardware (DXR). **É aqui que o peso some.**',
        },
        {
          name: 'Reserva',
          crate: 'mantida até sair',
          text: 'a emulação do VIctory (`victory-gpu`), para tudo que ainda não for nativo. Sem ela, o jogo ficaria sem imagem por semanas.',
        },
      ],
    },

    diagnosis: {
      title: 'Diagnóstico',
      intro:
        'Onde o tempo e a memória estão hoje, pela emulação. O ponto central: **o custo cresce em linha reta com os desenhos** e o frame é ditado pelos 4 workers da tradução; o próximo limite é a thread de submissão.',
      stats: [
        {
          label: 'CPU do código do jogo',
          value: '~30–35',
          unit: '%',
          detail: 'do processo. O resto é a nossa camada.',
          evidence: 'medido',
          source: 'PLANO.md §1.1',
        },
        {
          label: 'Workers da tradução',
          value: '~63',
          unit: 'ms cada',
          detail: '4 workers, 84–87 % do frame. ~240–260 thread-ms; ~6,2–6,7 µs × ~38 mil chamadas.',
          evidence: 'medido',
          source: 'PLANO.md §1.1',
        },
        {
          label: 'Custo por desenho',
          value: '~40–45',
          unit: 'µs de CPU',
          detail: '≈ 7 chamadas × 6,5 µs; ~10 µs de relógio nos 4 workers. 6 mil desenhos ≈ 60 ms; 12 mil ≈ 120 ms.',
          evidence: 'medido',
          source: 'PLANO.md §1.1',
        },
        {
          label: 'Thread de submissão',
          value: '~43',
          unit: 'ms/frame',
          detail: 'o próximo limite, depois dos workers.',
          evidence: 'medido',
          source: 'PLANO.md §1.1',
        },
        {
          label: 'GPU ocupada',
          value: '~43',
          unit: '%',
          detail: 'não é o gargalo: a placa espera a CPU.',
          evidence: 'medido',
          source: 'PLANO.md §1.1',
        },
        {
          label: 'Memória de vídeo',
          value: '~10 + ~13',
          unit: 'GB',
          detail: '~10 GB na placa e ~13 GB de memória do sistema que a placa lê.',
          evidence: 'medido',
          source: 'PLANO.md §1.1',
        },
      ] as Stat[],
      profile: {
        title: 'Para onde vai o tempo de cada desenho',
        intro:
          'Sonda F3.0, por frame, somando os 4 workers. Cada passo existe por causa de uma das três verdades do console que o PC não tem.',
        evidence: 'medido' as Evidence,
        source: 'PLANO.md §1.3',
        bars: [
          { label: 'montar os slots de descritor (o descritor do PC é objeto do driver)', value: 36.6, display: '36,6 ms' },
          { label: 'segurar o recurso vivo enquanto a lista roda (no PC ele pode morrer)', value: 30.5, display: '30,5 ms' },
          { label: 'conferir se a cópia na placa está em dia (buffers 10,4 + texturas 9,3 + estado 2,8)', value: 22.5, display: '22,5 ms' },
        ],
        conclusion:
          'Total medido: **89,6 ms, 35 % do tempo dos workers**; o resto é contabilidade da tradução. Dos 36,6 ms de descritores, 26,8 ms são registros que mudaram. Nada disso existe quando o motor cria recursos e descritores de PC uma vez.',
      },
      baseline: {
        id: 'n1',
        title: 'Linha de base (N1, victory-native)',
        intro: 'O "antes" medido de tudo o que a memória por intenção promete mudar. Cena da rua, 300 s (log198: 12 min).',
        evidence: 'medido',
        columns: ['Run', 'Build', 'fps', 'MB/f p/ placa', 'MB/f de volta', 'ms cópias', 'ms volta', 'mapeam./f', 'µs/cham.', 'RAM privada GB', 'RAM em uso GB'],
        align: ['l', 'l', 'r', 'r', 'r', 'r', 'r', 'r', 'r', 'r', 'r'],
        rows: [
          ['log188', 'D3', '15,9', '76,4', '5,1', '15,4', '10,9', '64', '6,47', '26,8', '20,9'],
          ['log190', 'D3', '15,9', '75,5', '4,8', '15,6', '11,1', '73', '6,47', '26,4', '20,5'],
          ['log194', 'D3', '14,9', '78,7', '5,5', '16,7', '11,4', '78', '6,67', '26,5', '20,6'],
          ['log198', 'D3 (12 min)', '16,4', '72,2', '4,3', '15,4', '11,6', '51', '6,33', '26,7', '20,8'],
          ['log191', 'D2', '15,1', '78,3', '5,1', '16,2', '10,9', '66', '6,65', '26,6', '21,3'],
          ['log189', 'controle', '14,5', '99,4', '5,6', '20,6', '10,9', '66', '6,55', '30,9', '26,6'],
        ],
        notes: ['O D2/D3 já tirou ~4 GB de RAM e ~20 MB/frame de cópia em relação ao controle.'],
        source: 'maratona-nativo.md (victory-native), seção N1',
      } as DataTable,
    },

    re: {
      title: 'O que a engenharia reversa já entregou',
      intro:
        'Feita no victory-native (`docs/native/re/`). Material sob NDA, saídas do Ghidra e o banco do executável ficam na pasta `private/` de cada um; no repositório entram só conclusões em paráfrase, com nomes nossos.',
      rows: [
        ['Camada de dispositivo', 'Um contexto por thread com cache de estado; só ~35 funções gráficas e ~10 de compute gravam comandos (flush do estado, flush das tabelas, draw, dispatch, ExecuteIndirect, barreiras, ciclo da lista, thread de submissão, cache de PSO). (A/B)'],
        ['Recursos', 'Onde o motor cria buffers, views de buffer, texturas sob demanda e back buffers, e onde guarda formato e dimensões no objeto do recurso. (A/B)'],
        ['Descritores', 'O motor faz cada registro **uma vez** e só copia registros prontos para as tabelas de cada draw; os pontos de cópia já são interceptados hoje. (A)'],
        ['Memória', '13 pools mapeados, com quem lê e quem escreve cada um (medido por guarda de página). O anel por frame é um pool de 216 pedaços de 128 KiB com fence por pedaço, já usado no lugar. (A)'],
        ['Streaming', 'O DirectStorage escreve páginas de um page pool (~4 GB); o jogo as mapeia no heap de tiles da textura, e isso é 92 % dos remapeamentos. (A)'],
        ['Contrato do console', 'Em paráfrase: o remapeamento de páginas do console tem equivalente direto no `UpdateTileMappings` do PC; e regras do PC que o desenho tem de respeitar (seção Memória). (A)'],
      ],
      source: 'PLANO.md §3; victory-native re/R7–R12',
    },

    memoryDesign: {
      title: 'Memória por intenção: uma cópia só',
      intro:
        'O destino de cada pool, por classe de máquina. O que a CPU do jogo lê fica na RAM, usado no lugar; o que só a GPU usa vai para a VRAM, sem páginas de RAM.',
      table: {
        id: 'pools',
        title: 'Destino de cada pool',
        evidence: 'estimado',
        columns: ['Pool', 'Tamanho', 'Quem lê (medido)', '16 GB RAM + 8 GB VRAM', '≥ 32 GB RAM + ≥ 12 GB VRAM'],
        rows: [
          ['Heap de 32 bits', 'descritores e anel, 185 MB', 'CPU e GPU', 'RAM, usado no lugar (sem cópia); descritores convertidos uma vez', 'idem'],
          ['Onion', '~2,5 GB', 'CPU muito, GPU', 'RAM (a GPU lê pelo barramento)', 'idem'],
          ['Pools só da CPU', '~0,4 GB + heap esparso', 'CPU', 'RAM, sem guarda nem cópia', 'idem'],
          ['Garlic', '1,28 GB', 'CPU só escreve, GPU lê', 'RAM aberta no lugar como heap (0 cópia, 0 VRAM)', 'memória da placa mapeada para o jogo (ReBAR, `GPU_UPLOAD`; 22 GB/s de escrita medidos)'],
          ['ST', '1,79 GB reservados, ~313 MB vivos', 'só a GPU', 'VRAM, sem páginas de RAM', 'idem'],
          ['Page pool + alias', 'até ~4 GB', 'só a GPU', 'VRAM com orçamento de tiles (o que não cabe fica em memória do sistema que a GPU lê)', 'VRAM inteira'],
          ['Render targets e o nosso', '2,2–3,1 GB + descritores, pipelines, listas', 'GPU', 'VRAM', 'idem'],
        ],
        notes: [
          '**Alvo (estimativa C, a medir passo a passo):** RAM privada de ~26,5 para **~10–13 GB** (numa máquina de 16 GB, ~6–9 GB do jogo + o nosso irredutível); VRAM ~12–14 GB numa placa de 16 GB; tráfego por frame perto de zero.',
        ],
        source: 'PLANO.md §6.2',
      } as DataTable,
      rules: {
        title: 'Regras que a engenharia reversa impõe',
        items: [
          '**O anel e o heap de 32 bits não vão para a memória da placa:** a CPU do jogo lê ali, e VRAM lida pela CPU é lenta.',
          '**Não abrir no lugar o que vai receber tiles:** remove o device. O page pool na placa é um heap nosso; o que o DirectStorage escreve sobe por um anel de upload.',
          '**No PC, heap visível ao shader não pode ser origem de cópia de descritores:** os convertidos ficam num heap só da CPU e são copiados para o heap do shader.',
          '**O remapeamento de páginas do jogo vira `UpdateTileMappings` na fila do jogo,** como no console.',
          '**Memória não coerente só é lida pela CPU depois de uma fence:** se algum dia a CPU ler o que a GPU escreveu, a cópia de volta é feita na espera da fence, não depois de cada dispatch.',
        ],
      },
    },

    nativeDesign: {
      title: 'Recursos, descritores e comandos nativos',
      items: [
        { title: 'Recursos', text: 'Quando o motor cria um buffer ou uma textura, o backend cria o recurso D3D12 correspondente, no heap do pool certo, e guarda a referência junto ao objeto do motor. Fim do "qual recurso é este endereço?" e do "segurar vivo" a cada draw; o que nós despejamos vai para uma fila de destruição por fence.' },
        { title: 'Descritores', text: 'Quando o motor faz um registro, o backend faz o descritor do host **uma vez**, num heap só da CPU, e copia para o heap do shader quando a tabela é escrita. Samplers: o jogo usa ~32 mil slots e o D3D12 aceita 2.048, então há desduplicação.' },
        { title: 'Tabelas por índice', text: 'A root signature já é `DIRECTLY_INDEXED`: o shader indexa o heap espelho. Por draw sobram pipeline, constantes de root e o comando.' },
        { title: 'Comandos e barreiras', text: 'As funções de flush, draw e dispatch do motor gravam direto numa lista de comandos nossa. Hoje as barreiras em grupo do jogo viram uma barreira global; no nativo, cada transição vira a barreira certa.' },
        { title: 'Filas e fences', text: 'As filas do jogo (gráfica, compute assíncrono, cópia) viram filas do host, na ordem do jogo; o mapeamento de tiles entra na fila, como no console.' },
        { title: 'Apresentação', text: '30 fps travados com pacing nosso a 33,3 ms. FSR 4 (já integrado), DLSS via Streamline, frame generation (FSR 4 FG e DLSS FG), Reflex e Anti-Lag 2, todos opcionais. HUD de tempos por estágio.' },
      ],
      source: 'PLANO.md §7 e §8',
    },

    rtDesign: {
      title: 'Ray tracing por hardware (DXR)',
      intro:
        'A fidelidade gráfica do console é meta, e ela exige ray tracing por hardware. O que já se sabe, por que o nativo resolve e o desenho.',
      today: {
        title: 'Como o jogo faz ray tracing hoje',
        items: [
          '**Não usa API de ray tracing:** a travessia é código compute do próprio jogo; só o teste de um nó é instrução de hardware no console.',
          '**As estruturas estão no formato do hardware do console.** As estáticas do mundo vêm empacotadas nos dados e são reidratadas na GPU uma vez, quando chegam pelo streaming (~3 mil na abertura); as dinâmicas são construídas e refeitas todo frame por um builder compute.',
          '**Para que serve:** sombras de luzes locais e distantes, luz indireta, reflexos e colisão de partículas, em 64 shaders de trace (20 opacos de um mesmo modelo, 36 com alpha test, 8 complexos).',
          '**No VIctory hoje:** o builder fica desligado por padrão (todo raio erra). Ligado e emulado, outros forks mediram ~+40 ms de GPU noutra placa e só 8 de 65 estruturas dinâmicas corretas. **Nunca foi medido na RX 9060 XT.**',
          '**Já feito na trilha DXR do VIctory:** detecção de DXR 1.1 (validada na RX 9060 XT), extrator e construtor de estruturas D3D12, e um emissor de `RayQuery` com **64 de 64 raios iguais à referência** nos RT cores da RX 9060 XT.',
        ],
        source: 'PLANO.md §8b.1',
      },
      why:
        'O upstream concluiu que mapear para DXR não é prático, porque a camada de tradução não conhece a geometria por trás das estruturas. **No Porto, a fronteira é o motor:** enganchamos onde o jogo entrega geometria e instâncias ao builder e onde ele pede tamanhos, e construímos as estruturas nós mesmos, com DXR. O jogo continua achando que as estruturas dele existem; os shaders de trace passam a consultar as nossas.',
      design: [
        { title: 'Estruturas estáticas', text: 'A reidratação do jogo roda uma vez; extraímos os triângulos e construímos a BLAS **uma vez**, em cache enquanto a estrutura viver.' },
        { title: 'Estruturas dinâmicas', text: 'As entradas do builder viram builds e refits DXR numa fila de compute assíncrona.' },
        { title: 'Tamanhos e TLAS', text: 'Respondemos na hora às consultas de tamanho do jogo (acaba com o "8 de 65 corretas"); o TLAS é refeito por frame a partir das instâncias do jogo, com os ids que ele espera.' },
        { title: 'Shaders de trace', text: 'O laço de travessia é trocado por `RayQuery`: primeiro os 20 opacos, depois os 36 com alpha test; os 8 complexos ficam emulados. Muda a chave do cache de shaders: warm obrigatório.' },
        { title: 'Memória', text: 'Estruturas e scratch em VRAM, com orçamento; em placas de 6 GB, estruturas compactadas, distância de corte e menos instâncias.' },
        { title: 'Sem ray tracing', text: 'A luz indireta aproximada do VIctory, só como modo de desempenho mínimo; sem promessa de fidelidade.' },
      ],
      goals: [
        '**Fidelidade:** a imagem com RT por hardware igual à do builder emulado nos casos em que ele acerta (sombras, luz indireta e reflexos presentes, sem luz vazando nem reflexo de céu), conferida em folhas lado a lado.',
        '**Desempenho:** 30 fps estáveis com RT ligado na cena de referência na máquina A; na máquina B (6 GB), 30 fps com DLSS.',
      ],
      source: 'PLANO.md §0 (decisão 8) e §8b',
    },

    phaseItems: [
      {
        phase: 'Fase 0',
        title: 'Fundação',
        mode: 'curta, sequencial; destrava todo o resto',
        items: [
          { code: 'P0.1', title: 'Repositório e regras', status: 'andamento', text: 'Repositório privado criado, com plano, regras de contribuição e licença. Pronto quando compilar vazio com `cargo xtask policy` na main.' },
          { code: 'P0.2', title: 'Importar a base do VIctory', status: 'planejado', text: 'Com atribuição e o SHA de origem. Pronto quando o jogo rodar pela reserva exatamente como na main do victory-native (mesmo fps, mesma folha).' },
          { code: 'P0.3', title: 'Medição padrão', status: 'planejado', text: 'Harness, scripts, pacote do benchmark e o livro de RAM no repositório; um run de controle por máquina.' },
          { code: 'P0.4', title: 'Guia da engenharia reversa local', status: 'planejado', text: 'Como montar o banco e o Ghidra a partir da própria cópia do jogo, dentro de `private/`.' },
        ],
      },
      {
        phase: 'Fase 1',
        title: 'Engenharia reversa dirigida',
        mode: 'muito paralela; começa já',
        items: [
          { code: 'Base', title: 'Camada de dispositivo, recursos, descritores, memória e streaming', status: 'concluido', text: 'Feita no victory-native (R7–R12).', evidence: 'medido' },
          { code: 'P1.1', title: 'Contexto do motor por thread', status: 'planejado', text: 'Os campos que o flush de estado e o das tabelas leem. O trabalho mais longo.' },
          { code: 'P1.2', title: 'Objeto de recurso', status: 'planejado', text: 'Layout completo, ciclo de vida e quem libera.' },
          { code: 'P1.3', title: 'Barreiras em grupo', status: 'planejado', text: 'O formato dos grupos e a tradução para barreiras do D3D12.' },
          { code: 'P1.4', title: 'Filas, fences e submissão', status: 'planejado', text: 'Como os 2 frames em voo sincronizam e o que mantém o watchdog do jogo feliz.' },
          { code: 'P1.5', title: 'Laço de frame, apresentação e pacing', status: 'planejado', text: 'Onde travar em 30 fps e onde ligar frame generation, Reflex e Anti-Lag.' },
          { code: 'P1.6', title: 'Interface (Scaleform)', status: 'planejado', text: 'A camada de interface, para o piloto da Fase 4.' },
          { code: 'P1.7', title: 'Sonda de chamadores', status: 'planejado', text: 'Confirma em runtime que 100 % das chamadas de lista vêm das ~45 funções mapeadas.' },
          { code: 'P1.8', title: 'ExecuteIndirect e bundles', status: 'planejado', text: 'O jogo monta comandos à mão em algum lugar?' },
          { code: 'P1.9', title: 'Texturas: tiling e layout', status: 'planejado', text: 'Bloco de 64 KiB do console ↔ tile de 64 KiB do D3D12, com teste unitário.' },
        ],
      },
      {
        phase: 'Fase 2',
        title: 'Infraestrutura de ganchos',
        mode: 'núcleo sequencial, depois paralela',
        items: [
          { code: 'P2.1', title: 'Motor de ganchos', status: 'planejado', text: 'Tabela declarativa, conferência de bytes, trampolim, chave por subsistema, telemetria, testes. A base.' },
          { code: 'P2.2', title: 'Modelo do motor em Rust', status: 'planejado', text: 'As estruturas da P1.1 e da P1.2.' },
          { code: 'P2.3', title: 'Modo híbrido', status: 'planejado', text: 'Cada subsistema nativo convive com a reserva, com uma regra clara de quem é dono de cada recurso.' },
        ],
      },
      {
        phase: 'Fase 3',
        title: 'Memória por intenção',
        mode: 'parcialmente paralela; o maior ganho de RAM',
        items: [
          { code: '2.1', title: 'Pool ST só na placa (victory-native)', status: 'concluido', text: 'Cópia de volta 5 → 0,6 MB/frame, fps +1 a +1,5. Validado e mergeado (PR #8 do victory-native). A P3.1 continua daqui.', evidence: 'medido' },
          { code: 'P3.0', title: 'Sondas baratas', status: 'planejado', text: 'Conjunto vivo do page pool (decide 8 GB), flags do mapeamento, livro de RAM numa máquina com 16 GB.' },
          { code: 'P3.1', title: 'ST sem RAM', status: 'planejado', text: 'O pool só da GPU vira VRAM pura.' },
          { code: 'P3.2', title: 'Garlic por classe de máquina', status: 'planejado', text: '`GPU_UPLOAD` com VRAM sobrando; aberta no lugar em placas de 8 GB.' },
          { code: 'P3.3', title: 'Page pool na placa', status: 'planejado', text: 'Em partes: heap de tiles nosso, DirectStorage para um anel de upload, orçamento de tiles para 8 e 6 GB.' },
          { code: 'P3.4', title: 'Heap esparso como memória privada', status: 'planejado', text: '' },
          { code: 'P3.5', title: 'Remover as cópias internas sem uso', status: 'planejado', text: '' },
          { code: 'P3.6', title: 'Perfis por classe de máquina', status: 'planejado', text: '16/8 e 6 GB, medidos em máquinas de verdade.' },
        ],
      },
      {
        phase: 'Fase 4',
        title: 'Recursos, descritores e comandos nativos',
        mode: 'a espinha; sequencial no núcleo',
        items: [
          { code: 'P4.1', title: 'Piloto: a interface pelo backend nativo', status: 'planejado', text: 'Ponta a ponta: gancho, recurso, descritor, comando. Prova a cadeia.' },
          { code: 'P4.2', title: 'Recursos nativos', status: 'planejado', text: 'Recurso D3D12 no heap do pool certo, destruição por fence.' },
          { code: 'P4.3', title: 'Descritores nativos', status: 'planejado', text: 'Uma vez por registro; samplers desduplicados; tabelas por índice.' },
          { code: 'P4.4', title: 'Gravador de comandos', status: 'planejado', text: 'Flush, draw, dispatch, ExecuteIndirect e cópias numa lista nossa.' },
          { code: 'P4.5', title: 'Barreiras e filas de verdade', status: 'planejado', text: '' },
          { code: 'P4.6', title: 'Migração passe a passe', status: 'planejado', text: 'Sombras, G-buffer, iluminação, partículas, pós; ray tracing por último. Um passe por pessoa ou dupla.' },
        ],
      },
      {
        phase: 'Fase 5',
        title: 'Frame, 30 fps e recursos de PC',
        mode: 'paralela desde já',
        items: [
          { code: 'P5.1', title: 'Pacing a 30 fps', status: 'planejado', text: 'Com o laço do jogo.' },
          { code: 'P5.2', title: 'FSR 4 + frame generation', status: 'planejado', text: 'Trazer do VIctory.' },
          { code: 'P5.3', title: 'DLSS + frame generation', status: 'planejado', text: 'Via Streamline.' },
          { code: 'P5.4', title: 'Reflex', status: 'planejado', text: '' },
          { code: 'P5.5', title: 'Anti-Lag 2', status: 'planejado', text: '' },
        ],
      },
      {
        phase: 'Fase 6',
        title: 'Estabilidade e herança do VIctory',
        mode: 'paralela',
        items: [
          { code: 'P6.1', title: 'Crash de carga', status: 'planejado', text: '12 cargas curtas sem o overlay suspeito; se confirmar, contorno.' },
          { code: 'P6.2', title: 'Pele que escurece', status: 'planejado', text: 'Validar a correção já escrita.' },
          { code: 'P6.3', title: 'Compatibilidade por fabricante', status: 'planejado', text: 'A mesma cena em AMD, NVIDIA e Intel, com folha.' },
        ],
      },
      {
        phase: 'Fase 7',
        title: 'Ferramenta para o usuário',
        mode: 'depois',
        items: [
          { code: 'P7.1', title: 'Instalador local', status: 'planejado', text: 'Confere a cópia do jogo do usuário e aplica tudo em memória (ou gera, na máquina dele, um executável modificado, se precisar). Nada do jogo é distribuído.' },
        ],
      },
      {
        phase: 'Fase 8',
        title: 'Ray tracing por hardware (DXR)',
        mode: 'começa já pela engenharia reversa; o núcleo depende dos ganchos',
        items: [
          { code: 'P8.0', title: 'Engenharia reversa do ray tracing do jogo', status: 'planejado', text: 'A interface do builder e quem a chama; o ciclo de vida das estruturas estáticas; o que a travessia devolve aos shaders seguintes; quais passes usam ray tracing e quanto da imagem depende de cada um. Depende de: nada. Paralelo: sim, já.' },
          { code: 'P8.1', title: 'Medir o builder emulado ligado', status: 'planejado', text: 'Custo de GPU e CPU e qualidade da imagem, nas duas máquinas de teste (nunca medido na RX 9060 XT). Depende de: P0.2. Paralelo: com P8.0.' },
          { code: 'P8.2', title: 'Trazer a trilha DXR do VIctory', status: 'planejado', text: 'Detecção de DXR, extrator e construtor de estruturas, emissor de `RayQuery`, ferramenta de auditoria, testes. Depende de: P0.2. Paralelo: com P8.0 e P8.1.' },
          { code: 'P8.3', title: 'Estruturas nativas', status: 'planejado', text: 'BLAS estáticas em cache, BLAS dinâmicas e refit, respostas de tamanho, TLAS por frame, fila assíncrona, orçamento de memória. Depende de: P8.0, P8.2 e **P2.1 (ganchos)**. Paralelo: estáticas × dinâmicas, uma dupla cada.' },
          { code: 'P8.4', title: 'Shaders de trace em `RayQuery`', status: 'planejado', text: '5 pilotos, depois os 20 opacos e os 36 com alpha test; os complexos ficam emulados. Depende de: P8.2 e P8.0; os testes ao vivo, de P8.3.' },
          { code: 'P8.5', title: 'Fidelidade e desempenho', status: 'planejado', text: 'Folhas lado a lado; 30 fps com RT na máquina A e, com DLSS, na máquina B. Depende de: P8.3 e P8.4.' },
          { code: 'P8.6', title: 'Modo sem ray tracing', status: 'planejado', text: 'A luz indireta aproximada do VIctory, para placas sem RT ou fracas. Paralelo: sim.' },
        ],
      },
    ] as PhaseBlock[],

    parallel: {
      title: 'Caminho crítico e o que roda em paralelo',
      criticalIntro: 'Sequencial: cada passo destrava o seguinte.',
      critical: ['P0.1', 'P0.2', 'P2.1', 'P2.3', 'P4.1', 'P4.2', 'P4.3', 'P4.4', 'P4.5', 'P4.6'],
      startNow: [
        'Toda a **Fase 1** (engenharia reversa).',
        '**P0.4** (guia da engenharia reversa local).',
        '**P5.2–P5.5** (recursos de PC na apresentação da reserva).',
        '**P6.1–P6.3** (estabilidade e compatibilidade).',
        '**P8.0** (engenharia reversa do ray tracing); **P8.1** e **P8.2** assim que a P0.2 existir.',
        'As sondas **P3.0**, assim que a medição padrão (P0.3) existir.',
      ],
      rtIntro: 'Ray tracing: as três primeiras em paralelo; a P8.3 depende também dos ganchos (P2.1).',
      rt: ['P8.0 + P8.1 + P8.2', 'P8.3 (+ P2.1)', 'P8.4', 'P8.5'],
      fronts: {
        id: 'frentes',
        title: 'Frentes para a equipe',
        evidence: 'meta',
        columns: ['Frente', 'Pessoas', 'Perfil', 'Hardware'],
        rows: [
          ['Engenharia reversa (P1)', '8–12', 'ER, Ghidra', 'qualquer, com o jogo'],
          ['Ganchos e modelo do motor (P2)', '3–5', 'Rust baixo nível', 'qualquer'],
          ['Memória (P3)', '4–6', 'Rust, D3D12', 'AMD e NVIDIA; alguém com 16 GB de RAM e alguém com 8/6 GB de VRAM'],
          ['Backend gráfico (P4)', '6–10', 'D3D12, gráficos', 'variado'],
          ['Recursos de PC (P5)', '3–5', 'SDKs da AMD e da NVIDIA', 'AMD, NVIDIA'],
          ['Ray tracing (P8)', '4–6', 'ER, DXR, shaders', 'GPUs com RT: AMD RDNA2+, NVIDIA RTX, Intel Arc'],
          ['Medição e compatibilidade (P0.3, P6.3)', '6–10', 'qualquer', '**o mais variado possível**: CPUs (inclusive X3D), GPUs, RAM'],
        ],
        source: 'PLANO.md §10',
      } as DataTable,
    },

    results: {
      title: 'Resultados medidos',
      intro: 'Com ganho ou sem, todo A/B fica registrado. Os sem ganho são os que mais ensinam: foram eles que mudaram o rumo.',
      tables: [
        {
          id: 'st',
          title: '2.1 — pool ST só na placa: validado e mergeado',
          intro: '`VICTORY_ST_GPU_ONLY=1` contra a `main` do victory-native. Mergeado (PR #8 do victory-native).',
          evidence: 'medido',
          columns: ['Métrica', 'Resultado'],
          align: ['l', 'r'],
          rows: [
            ['Cópia de volta', '5 → 0,6 MB/frame'],
            ['Tempo da cópia de volta', '~11 → ~7 ms'],
            ['fps', '+1 a +1,5'],
            ['Tradução', '−4 a −7 %'],
            ['RAM', 'igual'],
          ],
          notes: ['A RAM não mudou. Tirar as páginas de RAM desse pool é a P3.1 do Porto.'],
          source: 'PLANO.md §1.2',
        },
        {
          id: 'cauda',
          title: 'Cauda de frametime: D2 e D3',
          intro: 'D2 corta ~70 % das chamadas ao sistema; D3 corta mais da metade do que sobrava.',
          evidence: 'medido',
          columns: ['Build', 'Runs', 'fps do run', 'Frames > 100 ms', 'Runs no estado ruim'],
          align: ['l', 'l', 'r', 'r', 'r'],
          rows: [
            ['Controle', 'log160, 166, 168, 170, 172, 189', '11,0 – 14,5', '2,3 – 30,1 %', '6 de 6'],
            ['D2 (`SOFT_VIEWS`)', 'log167, 169, 171, 191', '14,9 – 15,9', '0,2 – 4,2 %', '1 de 4'],
            ['D3 (D2 + leituras de arquivo direto nas páginas)', 'log188, 190, 194', '15,9 / 15,9 / 14,9', '0,2 / 0,3 / 1,2 %', '0 de 3'],
          ],
          notes: ['Veredito: **ganho em estabilidade**, não em fps médio. O estado ruim não voltou em ~2.100 s de cena; −4 GB de RAM. Está na `main` do victory-native.'],
          source: 'RELATORIO-2026-11-29.md §2.1, CAUDA-ESTUDO.md, PLANO.md §1.2',
        },
        {
          id: 'm8',
          title: 'Cortes na tradução por draw: encerrados sem ganho',
          intro: 'Exemplo: M8.1, CBV por deslocamento (`VICTORY_CBV_OFFSET=1`). Montou 40–50 % menos tabelas, e o custo por chamada não mudou.',
          evidence: 'medido',
          columns: ['Run', 'Config', 'fps', 'ms', 'µs/cham.', 'thread-ms', 'draws', 'cache'],
          align: ['l', 'l', 'r', 'r', 'r', 'r', 'r', 'l'],
          rows: [
            ['log153', 'desligado', '13,0', '77,1', '6,19', '237,3', '5.135', 'ok'],
            ['log154', 'ligado', '12,8', '77,9', '6,33', '230,9', '4.824', 'frio: não vale'],
            ['log155', 'desligado', '11,5', '87,1', '6,00', '229,6', '5.147', 'ok'],
            ['log156', 'ligado', '10,8', '92,2', '6,03', '217,1', '4.836', 'ok'],
          ],
          notes: [
            'Por draw −1 %, por chamada 0: **ruído**.',
            'Também corretos e sem ganho: **M8.2** (views únicas e tabela de índices), o **cache de descritores**, `LIST_REFS` e `ROOT_WINDOW_MB`. Por isso o plano parou de otimizar a emulação.',
          ],
          source: 'OPTIMIZATION-LOG.md, PLANO.md §0 e §1.2',
        },
        {
          id: 'bcpack',
          title: 'Cache de BCPack decodificado: sem ganho',
          intro: 'Cena de streaming (andando reto), 300 s, cache vazio, cheio e desligado.',
          evidence: 'medido',
          columns: ['Métrica', 'Resultado'],
          align: ['l', 'r'],
          rows: [
            ['Acertos do cache', '99,5 %'],
            ['Divergências na conferência byte a byte', '0 (20.178 acertos, log220)'],
            ['Núcleo de CPU poupado', '~0,1'],
            ['fps com cache', '19,4 / 19,4'],
            ['fps sem cache', '20,3 / 17,9 (ruído)'],
          ],
          notes: ['A decodificação já custa só ~0,1–0,2 núcleo. Encerrado.'],
          source: 'maratona-nativo.md, PLANO.md §1.2',
        },
      ] as DataTable[],
    },

    protocol: {
      title: 'Protocolo de medição',
      items: [
        '**Cena de referência** com o pacote do benchmark (save fixo, harness, scripts, protocolo, launcher de exemplo), perfil Series S + FSR do PC, sem pacer, sem frame generation. **Sempre contra um controle da `main` na mesma máquina**: números de máquinas diferentes não se comparam.',
        '**A/B intercalado:** ≥ 3 runs de 300 s por braço; diferença menor que 5 % é ruído; cache quente (o harness avisa "CACHE FRIO").',
        '**Folha de capturas** a cada 10–15 s em runs de 300–420 s, olhada por uma pessoa. Defeitos intermitentes só aparecem depois de minutos.',
        '**Máquina constante:** nenhum jogo aberto em paralelo e nenhum build durante a medição. O que roda sempre pode ficar, desde que fique igual nos dois braços (na máquina de referência, o software da transmissão ao vivo fica ligado em todos os benchmarks). Registrar no run o que mudou.',
        '**O que reportar:** fps, ft50/ft95/ft99, frames > 100 ms, tradução enquanto houver reserva, thread de submissão, RAM privada e working set, VRAM local e não local, MB copiados por frame, e a folha.',
        '**Teste de RAM proposto** (4 configurações, 3×300 s cada): controle; o Windows limitado a 32 GB; 2 módulos em vez de 4; e memória mais rápida. As duas primeiras cedo; as outras depois dos cortes de RAM da Fase 3.',
        '**Por fabricante e por classe de máquina:** a mesma cena em AMD, NVIDIA e Intel; 16/8 e 6 GB provados em máquinas de verdade.',
      ],
      machines: {
        title: 'Máquinas de teste',
        items: [
          { name: 'Máquina A', spec: 'Ryzen 7 5700X + RX 9060 XT 16 GB', role: 'desenvolvimento principal e máquina de referência dos números desta página (RDNA 4 primeiro).' },
          { name: 'Máquina B', spec: 'notebook i7-11800H + RTX 3060 6 GB', role: 'o caminho NVIDIA (DLSS, Reflex, DXR nos RT cores da NVIDIA), o perfil de 6 GB de VRAM e uma CPU Intel; testa cada marco.' },
        ],
        note: 'Números de uma máquina não se comparam com os de outra: cada A/B tem o seu controle na mesma máquina.',
      },
      source: 'PLANO.md §11, PROTOCOLO-BASELINE-RUA.md',
      download: {
        title: 'Pacote do benchmark de referência',
        text: 'Para medir na sua máquina do mesmo jeito que a gente: o save fixo da cena da rua, o harness (`auto-run.ps1`, `folha.ps1`), os scripts de análise (`resumo_rua.py`, `cpu_bons.py`, `linha_nativo.py`), o protocolo completo e um launcher de exemplo. Não inclui o jogo nem nenhum arquivo dele: você precisa da sua própria cópia, e ajusta os caminhos no topo do `auto-run.ps1` e no launcher. Compare sempre com um run de controle da `main` na mesma máquina.',
        file: 'downloads/baseline-rua-benchmark.zip',
        label: 'Baixar o pacote do benchmark (.zip, ~0,6 MB)',
      },
    },

    conventions: {
      title: 'Convenções',
      items: [
        { term: 'RVA', text: 'endereços como `+0x…` relativos à base `0x140000000` da build 1.0.2.1. Outra versão do jogo muda tudo; por isso os ganchos usam assinaturas de bytes.' },
        { term: 'Evidência A', text: 'medido em runtime, ou lido no código ou documento com constantes que batem.' },
        { term: 'Evidência B', text: 'forte por estrutura (vtable, padrão de chamada).' },
        { term: 'Evidência C', text: 'estimativa.' },
        { term: 'Chaves', text: 'toda mudança de comportamento fica atrás de uma chave desligada por padrão, com a reserva intacta ao lado, até um A/B provar ganho sem defeito de imagem.' },
        { term: 'Sondas `*_PROBE`', text: 'só contadores; não mudam o comportamento do jogo.' },
        { term: '`private/`', text: 'material sob NDA, saídas do Ghidra, o banco do executável, dumps e logs com dados do jogo. Nada dali vai para commit, PR, issue, Discord ou este PRD.' },
      ],
    },

    contributing: {
      title: 'Como contribuir',
      intro:
        'O repositório principal agora é o **Porto** (privado). O primeiro passo é o Discord: lá você escolhe uma tarefa do plano e combina com quem já está nela.',
      rules: [
        '**A `main` é sagrada:** tudo por PR; nunca push direto nem `push --force`. Se a main quebrar, reverter o PR culpado.',
        '**Uma mudança por PR**, até ~400 linhas de código. Ligar uma chave por padrão é outro PR, depois do A/B.',
        '**Implementação grande:** branch própria, entregue em etapas pequenas.',
        '**Merge só pelo mantenedor** (diretamente ou pelo agente orquestrador dele). Colaboradores e outros agentes abrem PR e não fazem merge.',
        '**Nada do jogo em nenhum commit** (`cargo xtask policy`), e nada de `private/`.',
        '**PR mergeado que muda resultado, fase ou plano atualiza este PRD**, citando o PR.',
      ],
      branches: [
        ['`p<fase>/`', 'um passo de uma fase (ex.: `p3/st-sem-ram`)'],
        ['`re/`', 'sondas de engenharia reversa (só contadores)'],
        ['`fix/`', 'correção de defeito'],
        ['`docs/`', 'só documentação'],
        ['`wip/`', 'trabalho pausado ou não testado'],
        ['`exp/`', 'experimento encerrado, guardado como referência'],
      ],
      mergeChecklist: [
        'Portões verdes, incluindo `cargo xtask policy`.',
        'Rodou no jogo com a chave ligada, cache quente, sem crash novo.',
        'Folha de capturas olhada por uma pessoa; defeito novo bloqueia.',
        'A/B: ≥ 3 runs de 300 s com e ≥ 3 sem, contra a `main` na mesma máquina.',
        'Veredito escrito: ganho (> 5 %), neutro mas útil, ou sem ganho (vira `exp/`).',
        'Merge feito pelo mantenedor.',
      ],
    },

    risks: {
      title: 'Riscos, sem enfeite',
      items: [
        { title: 'Ganchos presos à build 1.0.2.1', text: 'Outra versão do jogo muda os endereços. Assinaturas de bytes reduzem o custo de portar.' },
        { title: 'O contexto do motor é grande e sem nomes', text: 'Mapear o suficiente para gravar comandos direto é o trabalho mais longo (P1.1).' },
        { title: 'Barreiras em grupo', text: 'Precisam de tradução de verdade; errar dá imagem corrompida intermitente.' },
        { title: 'Placas de 8 e 6 GB', text: 'Dependem do orçamento de tiles; textura sem tile lê preto.' },
        { title: 'Ray tracing', text: 'O formato empacotado das estruturas estáticas não é conhecido (o plano contorna deixando a reidratação do jogo rodar); o mapa de ids entre as nossas estruturas e as do jogo precisa bater, senão o sombreamento sai errado; ler resultado sem acerto no `RayQuery` derruba o driver.' },
        { title: 'Modo híbrido', text: 'Dois donos possíveis para o mesmo recurso durante a migração. A regra da P2.3 precisa ser clara para não repetir a família de bugs do rastro e da pele.' },
        { title: 'Calendário', text: '6–8 semanas para um núcleo jogável nativo na cena de referência é **estimativa (C)**, não promessa.' },
      ],
      dont: {
        title: 'Não fazer (aprendido com medição)',
        items: [
          'Otimizar a tradução por draw.',
          'Destravar o intervalo de frame do jogo (`FRAME_INTERVAL_MS=0`): quebra a cadência, provado.',
          'Pôr o anel ou o heap de 32 bits na memória da placa; abrir no lugar o que recebe tiles.',
          'Ler fps de runs com o jogo aberto em paralelo ou com outro processo pesado na GPU.',
          'Generalizar números de uma máquina para outra.',
          'Copiar material sob NDA para o repositório.',
        ],
      },
    },
  },
}

export type Prd = typeof prd
