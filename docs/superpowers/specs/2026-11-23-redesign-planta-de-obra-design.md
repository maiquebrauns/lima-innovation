# Lima Innovations — redesign "Planta de obra"

Data: 2026-11-23 · Status: aguardando aprovação

## Intenção

Reestruturar o site da Lima Innovations LLC (empreiteira de exteriores em Loveland, CO: janelas, portas, siding, decks) para o melhor resultado visual possível e para converter mais visitantes em pedidos de orçamento. Público: proprietários no norte do Colorado decidindo a quem confiar uma obra de exterior. A página precisa provar capricho e confiança local e levar a um contato (formulário ou ligação).

## Objetivos

- Identidade visual própria, nascida do ofício (desenho técnico de obra), que não pareça template.
- Corrigir tudo que está quebrado: fontes não aplicadas, formulário que não envia, mobile sem menu no hero, páginas de serviço sem título/descrição, páginas de projeto órfãs.
- Hero com vídeo de scroll mantido, porém mais curto (~1.300px de rolagem em vez de ~2.900px) e mais leve.
- Estrutura de confiança na home: serviços, trabalhos reais, processo, área atendida, contato direto.
- Qualidade mínima: responsivo até 375px, foco visível, `prefers-reduced-motion`, contraste AA, labels e autocomplete nos formulários.

## Não-objetivos

- Não alterar nenhum arquivo de imagem (são originais da empresa). Podemos escolher onde cada imagem aparece e o enquadramento (`object-position`), nada além.
- Não traduzir o site (público é dos EUA; continua em inglês).
- Não criar CMS, blog ou backend próprio.

## Anti-objetivos (seria fracasso mesmo funcionando)

- Inventar depoimentos, números, garantias, prazos ou certificações.
- Visual de template: rótulo em caixa-alta mono sobre todo título, pílulas de vidro, brilhos desfocados, cards idênticos com a mesma sombra, fade-up em toda seção.
- Site mais pesado ou mais lento que o atual.

## Restrições

- Next.js 16.3.8 com `output: "export"` (site estático) e `images.unoptimized`. Ler `node_modules/next/dist/docs/` antes de usar APIs do Next.
- Tailwind v4, lucide-react, framer-motion já instalados. MapLibre já instalado.
- Envio de formulário precisa de serviço externo (site estático).

## Abordagens consideradas

1. **Planta de obra — escolhida pelo cliente.** Linguagem de desenho técnico (linhas de cota, carimbo de madeira), Archivo como família única, fotos retas e grandes. Distinta e ligada ao ofício.
2. Alpino editorial: serifa elegante, fotos em sangria, tom de revista. Premium, mas genérico hoje e menos ligado a obra.
3. Escuro cinematográfico: continuar o tom escuro com vidro e brilho. Reaproveita mais, mas é o que já parece template e prejudica a leitura de formulários.

Sobre os vídeos de scroll, o cliente escolheu **manter e encurtar** (em vez de trocar por hero estático).

## Sistema visual

### Cores

| Nome | Hex | Uso |
|---|---|---|
| Floresta | `#1F302B` | títulos, rodapé, header sólido |
| Pinheiro | `#2E4A40` | superfícies escuras secundárias |
| Cedro | `#A45A2A` | CTA primário, linhas de cota de destaque (5,2:1 sobre branco) |
| Cedro escuro | `#8B4A20` | hover do CTA |
| Neve | `#F3F4F1` | fundo da página (branco frio, não bege) |
| Papel | `#FFFFFF` | superfícies (formulário, menus) |
| Tinta | `#18211E` | texto corrido |
| Granito | `#5B625E` | texto secundário (≥ 4,5:1 sobre Neve) |
| Linha | `#D3D7D1` | fios e bordas |

Tokens em `@theme` do Tailwind v4 em `globals.css`; nenhum hex solto em componente.

### Tipografia

- **Archivo** (Google, variável, `axes: ["wdth"]`) como família única.
  - Títulos: largura ~75 (condensada), peso 700–800, `tracking -0.01em`, caixa de frase, `text-wrap: balance`.
  - Texto: largura 100, peso 400, 17px / 1,6, linha ≤ 70 caracteres.
  - Rótulos pequenos: largura 100, peso 600, caixa de frase (sem caixa-alta espaçada).
  - Números de cota e contagens: `tabular-nums`.
- Escala: 14 · 17 · 21 · 27 · 34 · 43 · 54 · clamp até 72 no hero.

### Elementos estruturais (com significado)

- **Linha de cota**: fio horizontal com marcas nas pontas e um rótulo no meio que *mede o conteúdo real* da seção (ex.: "4 services", "12 recent jobs", "6 towns"). Usada no cabeçalho de seção, alinhada à esquerda, estendendo-se até a borda da grade.
- **Linha de cota do hero**: barra na base do hero que cresce com o scroll e marca as 4 etapas reais do vídeo (Weather wrap → Siding → Deck & trim → Finished), nos tempos 0–25–50–75%. É o único momento "ousado" do site.
- **Carimbo**: um selo retangular no estilo carimbo de madeira serrada com fatos verificáveis ("Licensed & insured" / "Loveland, Colorado"). Aparece uma vez, na faixa de confiança.
- **Processo numerado 1–4**: é uma sequência real, então numeração é justificada.
- Cantos: fotos com 0–2px; botões 2px. Sem sombras exceto menus suspensos.

### Movimento

- Mantido: scrub do vídeo (hero e serviços), abrir/fechar menu, feedback do formulário, mudanças de cor no hover.
- Removido: `ScrollReveal` em toda seção, pulsos, pings, bounces, `transition-all`.
- `prefers-reduced-motion`: hero vira imagem estática (poster) com 100vh, sem scrub; páginas de serviço mostram as etapas como lista.

## Estrutura

### Navegação (uma só, em todas as páginas)

Um `Navbar` unificado: transparente com texto branco sobre o hero, sólido (Papel) depois dele; menu hambúrguer visível no mobile desde o topo; telefone sempre acessível. Itens: Services (com submenu), Work, Process, Service area, telefone `(970) 775-1830`, botão "Get a free quote". As páginas de serviço usam o mesmo Navbar, com uma segunda linha de abas para alternar entre os 4 serviços.

### Home

```
[Hero: vídeo de scroll, ~260vh de container (~1.300px de rolagem)]
  título + subtítulo + "Get a free quote" + "Call (970) 775-1830"
  linha de cota de progresso com as 4 etapas
[Faixa de confiança: carimbo + Loveland-based + free on-site estimates + cidades]
[Services: 4 linhas alternadas foto/texto, resumo, 4 itens "what's included", link]
[Recent jobs: as 12 fotos reais de obra (public/images, retrato) em grade,
  filtro por serviço, legenda com título e cidade]
[Featured projects: os 8 projetos de content.ts com link para /projects/[slug]]
[Process: 1 Call or request → 2 On-site measure & written quote → 3 Install → 4 Final walkthrough]
[Service area: mapa claro + lista de cidades]
[Quote: formulário + ligação direta + e-mail]
[Footer]
```

Observação: as fotos reais de obra (`public/images/*.jpg`, feitas no celular, em retrato) são o ativo mais confiável do site e hoje só aparecem escondidas nos carrosséis das páginas de serviço. Passam a ter destaque na home.

### Página de serviço (`/services/[id]`)

- Navbar + abas dos serviços.
- Vídeo de scroll encurtado (480vh → ~300vh) com os 4 cartões de etapa reestilizados no sistema (sem vidro).
- **Novo**: H1 com o nome do serviço, `fullDesc`, lista `highlights`, etapas do `roadmap` como lista legível (também é o fallback de movimento reduzido).
- Galeria do serviço (grade simples, sem carrossel de autoplay).
- Projetos relacionados (da mesma categoria) com link.
- Formulário com serviço pré-selecionado.

### `/services` (índice)

Hoje redireciona. Passa a listar os 4 serviços (mesma seção da home).

### Página de projeto (`/projects/[slug]`)

Reestilizada no sistema: título, descrição longa, recursos, galeria, vídeo de scroll quando houver, CTA para o serviço e para o orçamento. Linkada a partir da home e das páginas de serviço.

## Formulário de orçamento

- Um componente único `QuoteForm` (substitui `QuoteSection` e `CleanServiceQuoteForm`), com variação de serviço pré-selecionado.
- Envio via **Web3Forms** usando `NEXT_PUBLIC_WEB3FORMS_KEY`. Se a chave não estiver configurada, o envio abre o e-mail do visitante (`mailto:` para o e-mail da empresa) com os dados preenchidos — nunca mais "obrigado" falso.
- Campos: nome, telefone, e-mail, serviço, cidade, observações. `label htmlFor`, `autocomplete`, `inputmode`, erros inline, foco no primeiro erro, `aria-live` no status, spinner durante envio, honeypot anti-spam.
- O mapa continua preenchendo a cidade ao clicar "Request service here".

## Conteúdo e dados

- Telefone padronizado: `(970) 775-1830` / `tel:+19707751830`.
- Remover afirmações não verificáveis dos projetos: "Lifetime structural warranty", "30-year manufacturer warranty", prazos ("-4 DAYS", "ON TIME"), status de orçamento e áreas em pés quadrados. Ficam título, descrição, escopo e recursos técnicos. (Podem voltar se o cliente confirmar.)
- Cidades nas legendas da galeria: mantidas, marcadas para confirmação do cliente.
- Sem depoimentos até haver avaliações reais.
- Copy em voz ativa, direta, em caixa de frase. Hero: "Windows, doors, siding and decks built for Colorado weather."

## Desempenho

- Hero: poster com `priority`; vídeo começa com `preload="metadata"` e só baixa inteiro após o carregamento da página (idle). No mobile, usa uma versão 720p gerada com ffmpeg (todos os quadros-chave, para o scrub continuar suave) — os vídeos originais permanecem intactos.
- Mesma estratégia nas páginas de serviço.
- Remover CSS e componentes mortos (`ArrowRevealButton`, `LiquidGlassButton`, `FacadeComparison`, `ScrollCinemaTransformation`, `.btn-fly`, `ScrollReveal` se ficar sem uso).
- Vídeos sem uso (`gemini_*`, `Installers_*`, `Installing_windows_*`, `Constructing_wooden_*`, `transformation-keyint.mp4`, `windows-scroll-keyint.mp4`) ficam no lugar; listados para o cliente decidir.

## SEO e acessibilidade

- Um H1 por página; metadata por página; `theme-color`; JSON-LD `HomeAndConstructionBusiness` com nome, telefone, cidade e `areaServed` (só dados já existentes).
- Skip link, foco visível (`:focus-visible` com anel Cedro), alvos de toque ≥ 44px, `aria-label` em botões de ícone, ícones decorativos com `aria-hidden`, lista de cidades do mapa como botões comuns (sem `role="tab"` incorreto).

## Decisões tomadas por mim (para o cliente conferir)

1. Etapas do vídeo do hero (Weather wrap / Siding / Deck & trim / Finished) definidas a partir de quadros amostrados do vídeo.
2. Archivo como família única; paleta com fundo Neve frio.
3. Web3Forms com fallback `mailto:` — o cliente cria a chave gratuita depois, com o e-mail da empresa.
4. Remoção das afirmações não verificáveis listadas acima.
5. Fotos reais de obra em destaque na home; imagens "showcase" usadas nos projetos e serviços.
6. Versões 720p dos vídeos para mobile, geradas a partir dos originais.
7. Vídeos sem uso mantidos no repositório, apenas listados.

## Fica a cargo de quem implementa

Distribuição exata de cada imagem por seção, textos de apoio curtos, breakpoints finos, estilo do mapa claro.
