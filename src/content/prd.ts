/**
 * PRD do victory-native — TODO o texto e os números da página moram aqui.
 *
 * Como atualizar depois de cada PR:
 *  1. Mude `meta.updatedAt` (AAAA-MM-DD) e, se quiser, `meta.updateNote`.
 *  2. Atualize o estado (`status`) dos itens em `phases` e em `advanced.phaseItems`.
 *  3. Números novos: ponha o valor, a evidência (`medido`, `estimado`, `nao-validado` ou `meta`)
 *     e a fonte (documento e log). Número sem fonte nos documentos não entra.
 *
 * Formatação dentro dos textos: **negrito** e `código`. Nada mais.
 *
 * Regras do que NÃO entra aqui: nada que ajude a obter o jogo (links, nomes de release, pastas de
 * dump), nenhum dado pessoal (emails, usuários, caminhos de máquina), nenhum trecho de código
 * descompilado nem string do executável.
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
  items: PhaseItem[]
}

// ---------------------------------------------------------------------------------------------

export const prd = {
  meta: {
    project: 'victory-native',
    docTitle: 'PRD — victory-native',
    updatedAt: '2026-11-29',
    updateNote:
      'Fase 1 concluída; Fase 2 em execução (2.1 em validação); desenho da Fase 3 entregue.',
    referenceMachine: 'Ryzen 7 5700X · Radeon RX 9060 XT 16 GB · 64 GB de RAM',
    license: 'GPL-3.0 (herdada do VIctory)',
  },

  links: {
    discord: 'https://discord.gg/YefQaJUK4x',
    discordLabel: 'Entrar no Discord',
  },

  legalNotice:
    'O projeto **não distribui o jogo** nem nenhum arquivo dele, e não tem ligação com o desenvolvedor ou a editora. Para rodar, cada pessoa precisa da **sua própria cópia**. O repositório é privado: quem quer contribuir entra pelo Discord.',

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
      eyebrow: 'Documento de produto · atualizado com cada PR',
      title: 'Um jogo de console rodando no PC sem fingir que o PC é um console.',
      lead:
        'O victory-native roda no Windows a build de Xbox Series de um jogo de mundo aberto, a partir dos arquivos que cada pessoa já tem. É uma camada de compatibilidade em Rust e D3D12, fork do VIctory (GPL-3.0).',
    },

    oneLiner:
      'O código do jogo já roda direto na CPU do PC. O que pesa é a nossa camada fingindo que o PC tem a memória única do console. O projeto agora descobre, por engenharia reversa, onde cada pedaço de memória deve morar no PC, para parar de fingir.',

    problem: {
      title: 'Por que um jogo de console pesa tanto no PC',
      paragraphs: [
        'No console, o processador e a placa de vídeo usam **a mesma memória**. É como duas pessoas trabalhando na mesma mesa: o que uma escreve, a outra já vê.',
        'No PC são **duas mesas em salas diferentes**: a RAM, do processador, e a VRAM, da placa de vídeo, ligadas por um corredor. O jogo foi escrito achando que existe uma mesa só.',
        'Para ele funcionar, a nossa camada vira um carregador: **vigia** o que muda numa mesa, **leva cópias** pelo corredor nos dois sentidos e, a cada desenho, **confere** se cada referência ainda vale. Ela faz tudo isso porque não sabe a intenção do jogo e trata tudo como se pudesse ter mudado.',
        'Esse trabalho de carregador é o peso. O código do próprio jogo é só **~30–35 % da CPU** do processo.',
      ],
      console: {
        label: 'Console',
        caption: 'uma memória para CPU e GPU',
      },
      pc: {
        label: 'PC',
        caption: 'RAM e VRAM separadas; a camada copia entre elas',
      },
      facts: [
        { value: '~75 MB', text: 'copiados para a placa a cada frame (no console: zero)', evidence: 'medido' as Evidence },
        { value: '~27 ms', text: 'por frame gastos em cópias, para a placa e de volta', evidence: 'medido' as Evidence },
        { value: '~26,5 GB', text: 'de RAM privada no processo; o console dá ao jogo cerca de 8 a 13 GB', evidence: 'medido' as Evidence },
      ],
    },

    goals: {
      title: 'A meta',
      intro: 'Três metas, nesta ordem. Nenhuma tem data: cada passo só conta depois de medido.',
      items: [
        {
          horizon: 'Curto prazo',
          value: '20 fps',
          text: 'estáveis na cena de referência, o que pede ~50 ms por frame. Hoje estamos em ~65 ms.',
        },
        {
          horizon: 'Longo prazo',
          value: '30 fps',
          text: 'reais, com frametime regular (33,3 ms), **sem frame generation**. Quadro gerado não conta como desempenho.',
        },
        {
          horizon: 'PCs menores',
          value: '32 GB · 6 GB',
          text: 'rodar com 32 GB de RAM e placas de vídeo de 6 GB, e não só na máquina de referência.',
        },
      ],
    },

    status: {
      title: 'Em que pé estamos',
      intro:
        'Números da cena de referência (o personagem andando em círculos na rua, a partir de um save fixo) na máquina de referência. Cada cartão diz se o número é medido ou estimado.',
      stats: [
        {
          label: 'fps hoje na cena de referência',
          value: '~15–16',
          unit: 'fps',
          detail: '~65 ms por frame. Build de jogar (`main`): 15,3 fps num run de 180 s; 14,9–16,4 fps nos runs de 300 s da linha de base.',
          evidence: 'medido',
          source: 'maratona-nativo.md (log188–198, log210)',
        },
        {
          label: 'Frames acima de 100 ms',
          value: '0,2–1,2',
          unit: '%',
          detail: 'com o corte da cauda (D3), contra 2,3–30,1 % antes. Nenhum dos 3 runs de validação caiu no estado ruim.',
          evidence: 'medido',
          source: 'CAUDA-ESTUDO.md, RELATORIO-2026-11-29.md',
        },
        {
          label: 'Cópias por frame',
          value: '~75 + ~5',
          unit: 'MB',
          detail: '~75 MB sobem para a placa e ~5 MB voltam, ~27 ms por frame. A Fase 2 quer levar isso para perto de zero.',
          evidence: 'medido',
          source: 'maratona-nativo.md (linha de base N1)',
        },
        {
          label: 'RAM privada do processo',
          value: '~26,5',
          unit: 'GB',
          detail: 'O alvo em debate para a Fase 2 é ficar abaixo de 16 GB. É alvo, não medição.',
          evidence: 'medido',
          source: 'maratona-nativo.md (N1), PLANO-RE-E-NATIVO.md',
        },
      ] as Stat[],
      done: {
        title: 'Já resolvido',
        items: [
          '**Travadas longas contidas:** o estado em que as chamadas de memória ao Windows ficavam ~20× mais lentas sumiu nos runs de validação (D2/D3). Já está na build de jogar.',
          '**Rastro em volta dos objetos** (um frame antigo congelado na imagem): causa achada e corrigida.',
          '**Engenharia reversa da Fase 1 concluída:** 13 pools de memória mapeados, com quem escreve e quem lê cada um, de onde vem cada MB copiado e de onde vêm as travadas.',
        ],
      },
      doing: {
        title: 'Em andamento',
        items: [
          '**Fase 2, passo 2.1:** os buffers que só os shaders escrevem ficam na placa. Primeiro ganho de fps da Fase 2 (~+5–10 %), **ainda não validado**: falta a guarda de segurança ativa, as folhas de capturas e o terceiro par de runs.',
          '**Fase 3 (bindless direto):** desenho entregue; a sonda que decide a viabilidade está rodando.',
        ],
      },
      paused: {
        title: 'Pausado',
        items: [
          '**Pele que escurece** depois de alguns minutos (intermitente): correção escrita, ainda não compilada nem testada.',
          '**Crash intermitente na carga:** suspeito principal é um overlay de terceiros injetando trabalho na fila da placa. Teste barato planejado.',
        ],
      },
      learned: {
        title: 'Testado e descartado',
        items: [
          '**Cache em disco das texturas decodificadas:** correto, sem ganho mensurável. A decodificação já custa pouco.',
          '**Cortes dentro da camada atual (M8):** corretos, sem ganho. Foi o que mostrou que o caminho é a engenharia reversa.',
        ],
      },
    },

    phases: {
      title: 'As fases',
      intro: 'Cada fase só começa com a anterior medida. Datas não são prometidas.',
      items: [
        {
          id: 'f0',
          name: 'Fase 0',
          title: 'Fechar o que estava quase pronto',
          status: 'pausado',
          summary: 'Pausada para dar lugar à engenharia reversa. O corte das travadas (D3) entrou na build de jogar; pele e crash de carga esperam.',
          plain: 'Arrumar a casa antes da mudança.',
        },
        {
          id: 'f1',
          name: 'Fase 1',
          title: 'Mapa da intenção do jogo',
          status: 'concluido',
          summary: 'Repositório novo e engenharia reversa: memória, anel por frame, descritores, streaming, remapeamentos e a camada de dispositivo do motor.',
          plain: 'Descobrir o que o jogo faz com cada pedaço de memória.',
        },
        {
          id: 'f2',
          name: 'Fase 2',
          title: 'Memória dividida por intenção',
          status: 'andamento',
          summary: 'Cada pool vai para o seu lugar no PC. Onde se espera o maior ganho em RAM, cópias e travadas.',
          plain: 'Pôr cada coisa na mesa certa e parar de carregar cópias.',
        },
        {
          id: 'f3',
          name: 'Fase 3',
          title: 'Descritores sem resolver a cada draw',
          status: 'andamento',
          summary: 'Desenho entregue e sonda de viabilidade rodando. Os shaders passam a indexar direto um heap espelho; a resolução por draw deixa de existir. A fase do ganho de CPU.',
          plain: 'Parar de conferir cada referência a cada desenho.',
        },
        {
          id: 'f4',
          name: 'Fase 4',
          title: 'Backend próprio no motor',
          status: 'planejado',
          summary: 'Viável, mas caro (60–70 ganchos). Só depois das Fases 2 e 3. Aqui entra o Vulkan.',
          plain: 'Falar direto com o motor do jogo, sem traduzir.',
        },
      ] as Phase[],
    },

    method: {
      title: 'Como estamos trabalhando',
      intro: 'Uma regra atravessa tudo: diferença menor que 5 % é ruído, e "deve melhorar" sem medição não vale.',
      steps: [
        {
          title: 'Engenharia reversa',
          text: 'Perguntas medidas ao executável: quem escreve cada memória, quem lê, com que frequência. Cada resposta leva nível de evidência A, B ou C.',
        },
        {
          title: 'Medir',
          text: 'Sempre a mesma cena, com o save reposto, e uma linha de base antes de mudar qualquer coisa.',
        },
        {
          title: 'Mudar uma coisa por vez',
          text: 'Cada mudança fica atrás de uma chave desligada por padrão. O caminho antigo continua intacto ao lado.',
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
        'Um mantenedor e colaboradores voluntários da comunidade de uma live, com agentes de IA ajudando no código, nas sondas e na análise dos logs. Agente de IA não aprova o próprio PR: toda mudança passa por revisão de uma pessoa e por medição.',
    },

    community: {
      title: 'Como ajudar',
      intro:
        'O repositório é privado. O caminho para contribuir é o Discord: lá a gente combina quem pega cada tarefa, para duas pessoas não mexerem no mesmo arquivo.',
      ways: [
        { title: 'Código', text: 'Rust e D3D12: os passos da Fase 2 e da Fase 3, sondas e ferramentas de medição.' },
        { title: 'Engenharia reversa', text: 'Responder perguntas sobre o executável, sempre com nível de evidência e sem colar código dele.' },
        { title: 'Medição e testes', text: 'Rodar A/B na cena de referência com a sua cópia do jogo e mandar os números.' },
        { title: 'Olho na imagem', text: 'Conferir folhas de capturas atrás de defeitos que só aparecem depois de minutos.' },
      ],
    },

    glossary: {
      title: 'Glossário rápido',
      items: [
        { term: 'fps / frametime', text: 'quadros por segundo / quanto tempo leva cada quadro. 20 fps = 50 ms; 30 fps = 33,3 ms.' },
        { term: 'Cauda', text: 'os quadros muito lentos (acima de 100 ms) que viram travadas, mesmo com a média boa.' },
        { term: 'Camada de tradução', text: 'a parte nossa que converte o que o jogo pede à placa do console em chamadas D3D12 do PC.' },
        { term: 'Pool', text: 'um bloco de memória que o jogo reserva para um uso, como texturas ou buffers.' },
        { term: 'Descritor', text: 'uma "ficha" que diz à placa onde está um recurso e como lê-lo.' },
        { term: 'Chave VICTORY_*', text: 'um interruptor que liga uma mudança nova; vem desligado até o A/B provar ganho.' },
        { term: 'A/B', text: 'runs alternados com e sem a mudança, na mesma cena, para separar ganho de ruído.' },
        { term: 'Frame generation', text: 'quadros inventados entre os reais. Deixa a imagem mais fluida, mas não conta como desempenho aqui.' },
      ],
    },
  },

  // =============================================================================================
  // ABA 2 — AVANÇADO
  // =============================================================================================
  advanced: {
    intro:
      'Para quem quer desenvolver ou acompanhar a fundo. Números da máquina de referência, na cena de referência, salvo indicação. Os documentos citados estão em `docs/native/` no repositório.',

    architecture: {
      title: 'Arquitetura',
      intro:
        'Não há recompilação de CPU: o executável x86-64 do console roda dentro do nosso processo. Tudo o que ele pede à plataforma e à placa de vídeo passa por nós.',
      layers: [
        {
          name: 'Carregador',
          crate: 'victory-loader',
          text: 'carrega a imagem x86-64 original do jogo e a executa nativamente no nosso processo.',
        },
        {
          name: 'HLE (serviços do sistema)',
          crate: 'victory-hle',
          text: 'a nossa implementação da API de sistema do Xbox que o jogo importa: memória, threads, arquivos, DirectStorage.',
        },
        {
          name: 'Camada de tradução gráfica',
          crate: 'victory-gpu',
          text: 'traduz as listas de comandos D3D12 do console e a memória da GPU para o D3D12 do PC. As chamadas são anotadas nas threads do jogo e traduzidas por 4 workers nossos; uma thread nossa prepara a submissão; o `sync_heaps` espelha os descritores numa thread própria. **É aqui que está o peso.**',
        },
        {
          name: 'Tradutor de shaders',
          crate: 'victory-shader',
          text: 'converte os shaders do console (DXBC/DXIL e GFX10 pré-compilado) para shaders do PC, uma vez, num cache versionado. Não custa por frame; `victory shaders` e `victory warm --used` preparam tudo antes de medir.',
        },
        {
          name: 'Pipeline offline e formatos',
          crate: 'victory-pipeline · victory-formats',
          text: 'conversão dos dados do próprio usuário para formatos do PC, com cache por conteúdo; layouts de textura e texturas comprimidas (BCPack).',
        },
        {
          name: 'Camada de dispositivo do motor',
          crate: 'alvo da Fase 4',
          text: 'mapeada na Fase 1: um contexto por thread com cache de estado e máscara de sujos; só ~35 funções do contexto gráfico e ~10 do compute assíncrono chamam a command list. O motor liga buffers por endereço de GPU cru e copia ele mesmo descritores de 32 bytes, então um backend aqui herdaria os problemas de memória e descritores.',
        },
      ],
    },

    diagnosis: {
      title: 'Diagnóstico',
      intro:
        'Onde o tempo e a memória estão hoje. O ponto central: **o frame é ditado pelos 4 workers da tradução.** Cortes em outras threads melhoram RAM e travadas, mas só viram fps se liberarem CPU para eles.',
      stats: [
        {
          label: 'CPU do código do jogo',
          value: '~30–35',
          unit: '%',
          detail: 'do processo. A nossa camada é ~64 % (trace WPR).',
          evidence: 'medido',
          source: 'PLANO-RE-E-NATIVO.md',
        },
        {
          label: 'Workers da tradução',
          value: '~63',
          unit: 'ms cada',
          detail: '4 workers, 84–87 % do frame. É o recurso apertado.',
          evidence: 'medido',
          source: 'maratona-nativo.md (log168, log192)',
        },
        {
          label: 'Tradução por frame',
          value: '~240–260',
          unit: 'thread-ms',
          detail: '~6,2–6,7 µs por chamada × ~38 mil chamadas. Para 20 fps, precisa cair ~20 %.',
          evidence: 'medido',
          source: 'RELATORIO-2026-11-29.md, OPTIMIZATION-LOG.md',
        },
        {
          label: '`sync_heaps`',
          value: '12,9–13,4',
          unit: 'ms/frame',
          detail: 'numa thread própria; a submissão espera só ~1 ms por frame por ele.',
          evidence: 'medido',
          source: 're/R9-DESCRITORES.md, maratona-nativo.md',
        },
        {
          label: 'GPU ocupada',
          value: '~40–43',
          unit: '%',
          detail: 'fica parada ~25 ms por frame esperando a submissão. Não é o gargalo.',
          evidence: 'medido',
          source: 'OPTIMIZATION-LOG.md (log151), RELATORIO-2026-11-29.md',
        },
        {
          label: 'Texturas duplicadas',
          value: '~5,9',
          unit: 'GB',
          detail: 'da RAM privada são texturas que também existem na VRAM.',
          evidence: 'medido',
          source: 're/R10-STREAMING.md (log201)',
        },
      ] as Stat[],
      profile: {
        title: 'Para onde vai a CPU dos workers',
        intro:
          'Perfil por função (amostrador, build de diagnóstico). Fatia da CPU dos 4 workers. Os itens se sobrepõem: `write_fresh_table_slot` e `make_listed_in` estão dentro de `State::tables`.',
        evidence: 'medido' as Evidence,
        source: 'OPTIMIZATION-LOG.md (log158/159), maratona-nativo.md',
        bars: [
          { label: 'State::tables (montar tabelas de descritores)', value: 65.5, display: '~65 %' },
          { label: 'write_fresh_table_slot', value: 41, display: '~40–42 %' },
          { label: 'driver (D3D12Core, driver da AMD, d3d12)', value: 27, display: '~27 %' },
          { label: 'make_listed_in', value: 25, display: '~25 %' },
          { label: 'readable + shadow::find (resolver cada entrada)', value: 19.5, display: '~19–20 %' },
          { label: 'keep_ref', value: 11, display: '~10–12 %' },
          { label: 'criar views', value: 7, display: '~7 %' },
        ],
        conclusion:
          '**O custo é resolver e contabilizar cada entrada a cada draw, não criar ou copiar descritores.** Dois cortes grandes que tiraram criação e cópia (M8.1, M8.2) não baixaram o custo por chamada.',
      },
      baseline: {
        id: 'n1',
        title: 'Linha de base da Fase 2 (N1)',
        intro: 'O "antes" de tudo o que a Fase 2 promete mudar. Cena da rua, 300 s (log198: 12 min).',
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
        source: 'maratona-nativo.md, seção N1',
      } as DataTable,
      memory: {
        title: 'Memória hoje',
        items: [
          '**RAM privada:** ~26,5 GB com o D3 (30,9 GB no controle).',
          '**Placa:** ~10 GB de VRAM e ~9 GB de RAM compartilhada com a placa.',
          '**Console, para comparar:** o jogo recebe cerca de 8 a 13 GB.',
          '**Travadas (cauda):** o jogo faz as mesmas ~70 chamadas de mapeamento por frame, mas no estado ruim o tempo em chamadas de sistema sobe de ~1–3 ms para 50–265 ms por frame. O atraso está dentro do kernel; a raiz é emular o mapeamento de páginas do console.',
        ],
        source: 'PLANO-RE-E-NATIVO.md, OPTIMIZATION-LOG.md, README do repositório',
      },
    },

    re: {
      title: 'O que a engenharia reversa respondeu',
      intro: 'Síntese da Fase 1. A letra entre parênteses é o nível de evidência.',
      rows: [
        ['De onde vem a subida de ~75 MB/frame para a placa', '73 % do alias onde o jogo mapeia as páginas do page pool (texturas que chegam pelo DirectStorage); 15 MB/f do pool ST; 11 MB/f da arena garlic. (A)'],
        ['De onde vem a cópia de volta de ~5,5 MB/frame', '91 % do pool ST: buffers que **shaders escrevem**. A camada compara e devolve tudo o que um shader declara escrito (~16 GB/f declarados, 5,2 MB/f mudam). (A)'],
        ['A CPU do jogo lê esses pools?', 'Não no alias do page pool, não no ST; só escreve na garlic. Lê o heap de 32 bits e as arenas onion. (A)'],
        ['O anel por frame', 'Um pool de 216 pedaços de 128 KiB com fence por pedaço, ~10 MB/frame. Já é usado no lugar, sem cópia. (A/B)'],
        ['Quem faz as travadas da cauda', '92 % dos remapeamentos em regime são o streaming de texturas; 8 % um heap esparso de 64 KiB. (A)'],
        ['Como o jogo monta as tabelas de descritores', 'Copia registros de 32 bytes já prontos, guardados em cada recurso, para a tabela de cada draw; só refaz registros sujos. (A)'],
        ['Dá para ligar um backend nosso no motor?', 'Viável mas caro (60–70 ganchos), e herda os mesmos problemas: depois das Fases 2 e 3. (A/B)'],
      ],
      source: 'FASE2-DESENHO.md §1; re/R7 a re/R12',
    },

    phaseItems: [
      {
        phase: 'Fase 0',
        title: 'Fechar o que estava quase pronto',
        items: [
          { code: 'D3', title: 'Corte da cauda (menos chamadas de mapeamento)', status: 'concluido', text: '0 de 3 runs no estado ruim; está na `main` junto com a base gráfica.', evidence: 'medido' },
          { code: 'Pele', title: 'Material da pele que escurece', status: 'pausado', text: 'Causa provável lida no código (alias de formato de textura). Correção na branch `wip/pele`, não compilada nem testada.' },
          { code: 'Carga', title: 'Crash intermitente na carga', status: 'pausado', text: 'É o watchdog do próprio jogo. Último crash: fila de submissões vazia e overlays de terceiros carregados. Teste: rodar ~12 cargas curtas sem o overlay.' },
        ],
      },
      {
        phase: 'Fase 1',
        title: 'Engenharia reversa',
        items: [
          { code: 'N0', title: 'Repositório novo, privado, histórico preservado', status: 'concluido', text: 'Licença GPL-3.0 herdada, créditos mantidos, `cargo xtask policy` antes de todo push.' },
          { code: 'N1', title: 'Linha de base "nativo"', status: 'concluido', text: 'Cópias, RAM, mapeamentos e tradução numa tabela só.', evidence: 'medido' },
          { code: 'N2', title: 'ReBAR e `GPU_UPLOAD`', status: 'concluido', text: 'Heaps `GPU_UPLOAD` disponíveis; um buffer de 64 MiB na placa foi escrito pela CPU a 22,1 GB/s (uma passada, não sustentado).', evidence: 'medido' },
          { code: 'N3', title: 'Mapa de memória por intenção', status: 'concluido', text: '13 pools mapeados; atribuição por pool em nível A com a sonda `VICTORY_POOL_PROBE`.', evidence: 'medido' },
          { code: 'N4', title: 'O anel por frame', status: 'concluido', text: '216 pedaços de 128 KiB, ~79 tomados por frame, ~2,7 frames de folga. Já sem cópia.', evidence: 'medido' },
          { code: 'N5', title: 'Quem escreve os descritores', status: 'concluido', text: '~95,6 mil slots escritos por frame pelos stores do jogo; `sync_heaps` olha ~127 mil e espelha ~15,5 mil.', evidence: 'medido' },
          { code: 'N6', title: 'Streaming de texturas', status: 'concluido', text: '~557 MB por 10 s chegam pelo DirectStorage direto no page pool (3,98 GB); só a GPU lê.', evidence: 'medido' },
          { code: 'N7', title: 'Remapeamentos em regime', status: 'concluido', text: '~17 mil páginas mapeadas e ~15 mil desmapeadas por 10 s, 92 % no streaming.', evidence: 'medido' },
          { code: 'N8', title: 'Camada de dispositivo do motor', status: 'concluido', text: '81 funções lidas; Fase 4 viável mas cara.' },
          { code: 'N9', title: 'Síntese e desenho da Fase 2', status: 'concluido', text: '`FASE2-DESENHO.md`.' },
        ],
      },
      {
        phase: 'Fase 2',
        title: 'Memória dividida por intenção',
        items: [
          { code: '2.1', title: 'Pool ST só na placa (`VICTORY_ST_GPU_ONLY`)', status: 'validacao', text: 'Cópia de volta de ~5 para 0,6 MB/frame e ~+5–10 % de fps em 2 pares. Falta a guarda ativa, as folhas e o terceiro par.', evidence: 'nao-validado' },
          { code: '2.2a', title: 'Ligar o byte de "sem memória unificada" do device', status: 'descartado', text: 'O byte já estava ligado no nosso HLE; os montadores de tabela por draw não o leem.' },
          { code: '2.2b', title: 'Descritor por registro de origem (`VICTORY_DESC_BY_SOURCE`)', status: 'descartado', text: 'Os registros se repetem entre frames (86–98 %), mas criar views é só ~7 % do tempo dos workers: ganho líquido de ~2–3 %. Não vale.', evidence: 'medido' },
          { code: '2.4', title: 'Arena garlic em memória `GPU_UPLOAD` (ReBAR)', status: 'planejado', text: '~1.000 cópias pequenas por frame deixam de existir.', evidence: 'estimado' },
          { code: '2.3', title: 'Page pool como heap da placa, com tiles', status: 'planejado', text: 'O maior ganho de RAM e o que mata a cauda na raiz. Semanas.', evidence: 'estimado' },
          { code: '2.5', title: 'Heap esparso de 64 KiB em memória privada', status: 'planejado', text: 'Só se as chamadas de mapeamento restantes ainda pesarem.', evidence: 'estimado' },
          { code: 'BCPack', title: 'Cache em disco das texturas decodificadas (`VICTORY_BCPACK_CACHE`)', status: 'descartado', text: 'Correto, sem ganho mensurável. Guardado em `exp/bcpack-cache`.', evidence: 'medido' },
        ],
      },
      {
        phase: 'Fase 3',
        title: 'Bindless direto',
        items: [
          { code: 'Desenho', title: 'Desenho "bindless direto"', status: 'concluido', text: 'Entregue na branch `docs/f3-bindless`.' },
          { code: 'F3.0', title: 'Sonda de viabilidade (estado dos recursos)', status: 'andamento', text: 'Decide se as barreiras do próprio jogo bastam.' },
          { code: 'F3.1', title: 'CBV lido no lugar em todas as tabelas', status: 'planejado', text: '' },
          { code: 'F3.2', title: '`sync_heaps` monta todos os slots', status: 'planejado', text: 'Fora do caminho crítico, com cache por registro.' },
          { code: 'F3.3', title: '`keep_ref` e `readable` por submissão', status: 'planejado', text: '' },
          { code: 'F3.4', title: 'Samplers', status: 'planejado', text: 'Precisa deduplicar: ~32 mil no jogo, 2.048 no D3D12.' },
        ],
      },
      {
        phase: 'Fase 4',
        title: 'Backend nativo do renderer',
        items: [
          { code: 'F4', title: 'Backend nosso na camada de dispositivo do motor', status: 'planejado', text: 'Meses. Só depois das Fases 2 e 3. Protótipo natural: a interface (Scaleform). Aqui se decide entre D3D12 e Vulkan.' },
        ],
      },
    ] as PhaseBlock[],

    results: {
      title: 'Resultados medidos',
      intro: 'Com ganho ou sem, todo A/B fica registrado. Os sem ganho são os que mais ensinam.',
      tables: [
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
          notes: ['Veredito: **ganho em estabilidade**, não em fps médio. O D3 está na `main`.'],
          source: 'RELATORIO-2026-11-29.md §2.1, CAUDA-ESTUDO.md',
        },
        {
          id: 'st',
          title: '2.1 — pool ST só na placa',
          intro: '`VICTORY_ST_GPU_ONLY=1` contra a `main`. 2 pares válidos (dois runs caíram no crash de carga conhecido).',
          evidence: 'nao-validado',
          columns: ['Métrica', 'Com a chave (log217 / log221)', 'Sem (log219 / log222)'],
          align: ['l', 'r', 'r'],
          rows: [
            ['fps', '16,2 / 16,4', '14,7 / 15,6'],
            ['ms por frame', '61,6 / 60,9', '68,0 / 64,1'],
            ['Cópia de volta', '0,6 MB/f (6,4–7,1 ms)', '5,1–5,4 MB/f (11,1–11,4 ms)'],
            ['Subida para a placa', '65 MB/f', '76–81 MB/f'],
            ['µs/chamada (segundos bons)', '6,19 / 6,31', '6,56 / 6,69'],
          ],
          notes: [
            'Primeiro ganho de fps da Fase 2 (~+5–10 %), **ainda não promovido**: a rede de segurança não estava ativa ("0 páginas guardadas"), então "0 toques do jogo" ainda não prova nada.',
            'Falta: a guarda funcionando, as folhas conferidas e o terceiro par.',
          ],
          source: 'maratona-nativo.md, seção Fase 2',
        },
        {
          id: 'm8',
          title: 'M8.1 — CBV por deslocamento: sem ganho',
          intro: '`VICTORY_CBV_OFFSET=1`. Montou 40–50 % menos tabelas, e o custo por chamada não mudou.',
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
            'Por draw −1 %, por chamada 0: **ruído**. Os quatro runs tiveram regime ruim (cauda).',
            '**M8.2** (tabela de índices + views únicas, ~39 % dos slots no caminho novo): correto, 0 divergências byte a byte, **sem ganho**, ~8 % pior no único run válido. Encerrado em `exp/m8-views-unicas`.',
          ],
          source: 'OPTIMIZATION-LOG.md, RELATORIO-2026-11-29.md §2.2',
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
            ['Espaço em disco', '146 MB'],
            ['fps com cache', '19,4 / 19,4'],
            ['fps sem cache', '20,3 / 17,9 (ruído)'],
            ['Tempo até a textura aparecer', '~30 ms nos três modos'],
          ],
          notes: [
            'A decodificação já custa só 0,1–0,2 núcleo. Branch `exp/bcpack-cache`, não vai para a `main`.',
            'Andando reto a cena roda a ~19–20 fps, acima dos ~15–16 da rua em círculos: não comparar as duas cenas.',
          ],
          source: 'maratona-nativo.md, seção Fase 2',
        },
      ] as DataTable[],
    },

    phase2Design: {
      title: 'Desenho da Fase 2, pool por pool',
      intro: 'Ganhos **estimados** a partir de contadores medidos. Nenhum destino foi implementado ainda, exceto o 2.1, em validação.',
      table: {
        id: 'pools',
        title: 'Cada pool no seu lugar',
        evidence: 'estimado',
        columns: ['#', 'Pool', 'Hoje', 'Destino', 'Ganho estimado', 'Risco'],
        align: ['l', 'l', 'l', 'l', 'l', 'l'],
        rows: [
          ['2.1', '**ST** (1,79 GB, buffers escritos por shaders)', 'comparado e devolvido à RAM a cada dispatch', 'fica na placa; a memória do jogo só recebe cópia se alguém de fora da GPU pedir', '~10 ms/f de volta, ~4 ms/f de subida, −1,8 GB de RAM', 'médio: um leitor por outro endereço das mesmas páginas físicas'],
          ['2.2', '**Descritores** (heaps do jogo)', '`sync_heaps` varre ~127 mil slots/frame', 'converter cada registro uma vez num heap espelho (vira a Fase 3)', 'até ~13 ms/f do `sync_heaps`', 'samplers; views que não são 1:1'],
          ['2.3', '**Alias do page pool** (texturas do streaming)', 'cópia na RAM + subida para a placa', 'heap da placa; o remapeamento de páginas vira `UpdateTileMappings`', '~14 ms/f de subida, até −8,5 GB de RAM, −92 % das chamadas de mapeamento', 'alto: residência para placas de 6 GB'],
          ['2.4', '**Arena garlic** (1,28 GB, o jogo só escreve)', '~1.000 cópias pequenas por frame', 'ReBAR `GPU_UPLOAD`', '~3 ms/f, −0,6 a −1,3 GB', 'médio: lento se o jogo algum dia ler'],
          ['2.5', '**Heap esparso de 64 KiB**', '~1,3 mil mapas e desmapas por 10 s', 'memória privada comprometida', 'os ~8 % restantes das chamadas de mapeamento', 'médio: RAM do maior conjunto vivo (não medido)'],
          ['—', 'Heap de 32 bits, onion, pools `0x4`', 'sem cópia', 'ficam (a CPU lê)', '—', 'o anel **não** vai para ReBAR'],
        ],
        notes: [
          '**Soma estimada:** −74 de 75 MB/f de subida e −5,5 MB/f de volta (~25–27 ms/frame de cópias), até −13 ms/f de `sync_heaps`, até −10,7 GB de RAM (com 16 GB de VRAM).',
        ],
        source: 'FASE2-DESENHO.md §2',
      } as DataTable,
      honestLimit:
        '**Limite honesto do ganho em fps:** as cópias e o `sync_heaps` rodam em grande parte fora dos 4 workers. Tirá-los melhora RAM e cauda e libera CPU, mas o fps só sobe na proporção em que essas threads estiverem no caminho crítico — e cada passo mede isso.',
    },

    phase3Design: {
      title: 'Desenho da Fase 3: bindless direto',
      paragraphs: [
        'As tabelas **sem** constant buffer já são indexadas direto (a root signature do host é `DIRECTLY_INDEXED`). Os workers só montam do zero as ~16,5 mil tabelas/frame que têm CBV, e o custo é resolver cada entrada a cada draw.',
        '**Desenho:** o `sync_heaps`, fora do caminho crítico, monta todos os slots com cache por registro (86–98 % de repetição ali); o CBV é lido no lugar em todas as tabelas; `keep_ref` vai para o slot; `readable` roda uma vez por recurso por submissão. O worker fica só com pipeline, constantes de root, vértices e o draw. Não muda o tradutor (sem warm novo).',
      ],
      estimate: {
        value: '−53 %',
        text: 'do tempo dos workers no cenário realista (de ~63 para ~32 ms cada). Aí o frame passa a esperar a thread de submissão (~43 ms) e o jogo.',
        evidence: 'estimado' as Evidence,
        level: 'evidência C (palpite estruturado), sem protótipo',
      },
      steps: ['F3.0 sonda (decide a viabilidade)', 'F3.1 CBV no lugar', 'F3.2 `sync_heaps` monta tudo', 'F3.3 `keep_ref`/`readable` por submissão', 'F3.4 samplers'],
      risks: [
        'O estado dos recursos hoje é derivado pelo draw; no desenho, as barreiras do próprio jogo teriam de bastar.',
        'Texturas vistas pela primeira vez podem chegar um frame atrasadas.',
      ],
      source: 'maratona-nativo.md (desenho F3), re/R9-DESCRITORES.md',
    },

    protocol: {
      title: 'Protocolo de medição',
      items: [
        '**Cena de referência:** o personagem andando em círculos na rua, a partir de um save fixo reposto antes de cada run. Perfil Series S + FSR do PC, sem pacer, sem frame generation.',
        '**A/B intercalado** (A, B, A, B no mesmo dia): ≥ 3 runs de 300 s por braço.',
        '**Cache quente:** o harness avisa "CACHE FRIO" e o run não vale. Mexeu no tradutor de shaders ou numa chave que entra na tradução? `victory shaders` e `victory warm --used` antes.',
        '**Folha de capturas** a cada 10–15 s em runs de 300–420 s, olhada por uma pessoa. Defeitos intermitentes só aparecem depois de minutos.',
        '**Máquina quieta:** nenhum build ou outro processo pesado durante a medição.',
        '**Ruído:** diferença menor que 5 % entre runs separados é ruído. Builds de diagnóstico não valem para fps, só para contagens.',
        '**Ferramentas:** harness `auto-run.ps1` + `folha.ps1`; análise com `resumo_rua.py` (fps, frametime, tradução), `cpu_bons.py` (a tradução só nos segundos fora do regime ruim) e `linha_nativo.py` (cópias, RAM, mapeamentos).',
      ],
      source: 'PROTOCOLO-BASELINE-RUA.md, AGENTS.md §5',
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
        { term: 'RVA', text: 'endereços como `+0x…` relativos à base `0x140000000` da build 1.0.2.1. Outra versão do jogo muda tudo.' },
        { term: 'Evidência A', text: 'medido em runtime, ou lido no código com constantes que batem.' },
        { term: 'Evidência B', text: 'forte por estrutura (vtable, padrão de chamada).' },
        { term: 'Evidência C', text: 'palpite.' },
        { term: 'Chaves `VICTORY_*`', text: 'toda mudança de comportamento fica atrás de uma chave desligada por padrão, até um A/B provar ganho sem defeito de imagem.' },
        { term: 'Sondas `VICTORY_*_PROBE`', text: 'só contadores; não mudam o comportamento do jogo.' },
        { term: 'Saídas de RE', text: 'o banco do executável e as descompilações ficam fora do repositório; entram só conclusões, com offsets e nomes nossos.' },
      ],
    },

    contributing: {
      title: 'Como contribuir',
      intro: 'Resumo do `CONTRIBUTING.md`. O primeiro passo é o Discord, para combinar a tarefa.',
      rules: [
        '**A `main` é sagrada:** é a build que roda e serve de controle. Ninguém faz push direto; tudo entra por PR. Nada de `push --force` nem reescrita de histórico. Se quebrar, a prioridade é `git revert`.',
        '**Uma mudança por PR**, até ~400 linhas de código. Se a descrição precisa de "e também", são dois PRs.',
        '**Implementação grande:** branch de trabalho própria, entregue em etapas pequenas, atualizada por merge da `main`.',
        '**Nada do jogo em nenhum commit:** nem assets, nem código descompilado, nem strings. `cargo xtask policy` antes de todo push.',
      ],
      branches: [
        ['`f2/`', 'um passo da Fase 2'],
        ['`re/`', 'sondas de engenharia reversa (só contadores)'],
        ['`fix/`', 'correção de defeito'],
        ['`perf/`', 'corte de CPU ou GPU fora da Fase 2'],
        ['`docs/`', 'só documentação'],
        ['`wip/`', 'trabalho pausado ou não testado'],
        ['`exp/`', 'experimento encerrado, guardado como referência'],
      ],
      mergeChecklist: [
        'Portões verdes (`cargo check`, testes dos crates, `cargo xtask policy`).',
        'Rodou no jogo com a chave ligada, cache quente, sem crash novo.',
        'Folha de capturas olhada por uma pessoa; defeito novo bloqueia.',
        'A/B: ≥ 3 runs de 300 s com e ≥ 3 sem, com as tabelas de análise.',
        'Veredito escrito: ganho (> 5 %), neutro mas útil, ou sem ganho (vira `exp/`).',
        'Revisão de pelo menos uma pessoa além do autor.',
      ],
    },

    risks: {
      title: 'Riscos, sem enfeite',
      items: [
        { title: 'Tudo amarrado à build 1.0.2.1', text: 'Outra versão do jogo muda os endereços: ganchos e mapas precisam ser refeitos.' },
        { title: 'O executável é enorme', text: '~360 mil funções e só ~1,3 % do código nomeado. Por isso a engenharia reversa parte de perguntas medidas.' },
        { title: 'Os ganhos da Fase 2 são estimados', text: 'O único número real até agora é o do 2.1, ainda não validado.' },
        { title: 'fps pode não subir junto', text: 'O frame é ditado pelos workers da tradução. Cortar cópias melhora RAM e travadas antes de melhorar fps.' },
        { title: 'Placas de 6 GB', text: 'O page pool na placa precisa de residência por tiles; sem isso, a meta de 6 GB não fecha.' },
        { title: 'As Fases 2 e 3 mexem no que funciona', text: 'Por isso tudo vai atrás de chave, com o caminho atual intacto e A/B a cada passo.' },
        { title: 'A Fase 4 é um projeto de meses', text: 'Não começa sem as Fases 2 e 3 e não resolve a memória sozinha.' },
        { title: 'Defeitos abertos', text: 'Pele que escurece e crash intermitente na carga atrapalham testes automáticos e checagem visual.' },
      ],
    },
  },
}

export type Prd = typeof prd
