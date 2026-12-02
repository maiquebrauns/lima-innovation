# Lima Innovations · "Built to Last" (9:16, ~45 s)

Versão 1 · 30/11/2026 · rascunho para aprovar antes de gerar vozes.
Formato 1080×1920, 30 fps. Narração e textos na tela em inglês (clientes do norte do Colorado).
Voz: Eleven v4, voz `sd63ZkbzEI8aQTTWX7VK` (escolhida pelo usuário em 30/11), uma fala por take.
Arquivos em `filme/assets/audio/vo/sd63/take01.mp3` até `take09.mp3`. Fluxo no ElevenLabs: `uzKyQGv3Im7LVpzJfudp`.
Custo: 544 créditos nas 9 falas, mais 128 do teste das vozes Michael e Laurel (30/11).

30/11: os tempos da tabela foram refeitos com a duração real de cada take (≈ 0,6 s de respiro entre falas).
Durações: 01 5,28 · 02 2,08 · 03 5,12 · 04 4,56 · 05 5,60 · 06 5,68 · 07 3,60 · 08 1,76 · 09 5,44 s.

**Movimento:** dor (casa cansada) → virada (logo) → como funciona (2 passos) → prova (mapa + fotos reais) → oferta (free estimate) → marca + telefone.

**Logo:** o do próprio site (`LogoMark` do `Navbar.tsx`: dois traços de montanha/telhado, 40×32) com "LIMA / INNOVATIONS LLC" em Archivo. Por ser só traço, dá para desenhá-lo na tela.

**Cores do site:** forest `#1f302b`, pine `#2e4a40`, cedar `#a45a2a`, snow `#f3f4f1`, ink `#18211e`, granite `#5b625e`. Fonte Archivo.

**Estilo:** flat e quente, uma casa desenhada em código que é o fio do filme inteiro: começa velha e vai sendo trocada peça por peça. Fotos reais das obras entram como prova, em polaroids. Cores e fontes do site novo (planta de obra).

| # | Cena | Fala no filme | O que aparece na tela | Narração (EN) | Encaixe |
|---|---|---|---|---|---|
| 1 | Dor | 0,30 – 5,58 | casa desenhada, cinza e cansada: vento entra pela janela (linhas de ar), tábua de siding descasca e cai, deck range e uma tábua racha; termômetro e conta de luz subindo | *Drafty windows. Peeling siding. A deck you're afraid to step on.* | cada problema na palavra dele |
| 2 | Virada | 6,20 – 8,28 | a casa treme, a poeira sobe e congela no ar; "Your home / deserves better." | *Your home deserves better.* | "better" com a poeira parada |
| 3 | Marca | 8,90 – 14,02 | logo do site: as montanhas/telhados se desenham em traço (cedar), "LIMA / INNOVATIONS LLC" sai de trás delas; a casa se refaz peça por peça no nome de cada serviço: janelas novas encaixam, porta nova gira, siding desce em faixas, deck monta tábua por tábua | *Lima Innovations. Windows, doors, siding and decks, done right.* | cada peça na palavra dela |
| 4 | Passo 1 | 14,80 – 19,36 | trena gigante mede a casa, prancheta com o orçamento se preenche sozinha, selo FREE carimba | *First, we come out, measure everything, and give you a clear, free quote.* | carimbo FREE em "free" |
| 5 | Passo 2 | 20,10 – 25,70 | a parede do job story: tear-off → HardieWrap → siding novo (fotos reais em polaroid, como no site); flocos de neve e sol batem na parede nova e ricocheteiam; vassoura passa e limpa a tela | *Then our crew tears off the old and builds it new, with materials made for Colorado weather.* | neve e sol em "Colorado weather" |
| 6 | Prova | 26,50 – 32,18 | selo SINCE 2012 carimba no topo; mapa do norte do Colorado; pinos caem em Loveland, Fort Collins, Windsor, Berthoud, Longmont, Greeley e cada um puxa uma foto real de obra | *Since 2012, homes all across Northern Colorado, from Loveland to Fort Collins.* | selo em "2012", pinos no ritmo das cidades |
| 7 | Promessa | 32,80 – 36,40 | a casa nova, inteira, com sol; "Quality exterior improvements. / Built to last." | *Quality exterior improvements, built to last.* | junto com a voz |
| 8 | Oferta | 37,00 – 38,76 | prancheta volta com FREE ESTIMATE carimbado, confete de serragem | *Get your free estimate today.* | carimbo em "free" |
| 9 | Marca + contato | 39,40 – 44,84 | logo do site, (970) 775-1830 se discando, "Since 2012 · Licensed & Fully Insured", botão Call now | *Lima Innovations. Call nine-seven-zero, seven-seven-five, eighteen-thirty.* | número na tela junto com a fala |

Fim do filme em ≈ 46,5 s (silêncio final com o logo).

## O que eu supus (confirmar)

- "Done right", "clear quote" e "tears off the old" vêm do que o site já diz.
- Prova real: nome registrado em 09/10/2012 → "Since 2012" na cena 6 e no final (30/11). Sem estrelas nem número de obras.
- Nenhuma marca citada na narração (30/11: a fala da cena 5 deixou de citar James Hardie e Anlin).
- Cidades: as 6 da área de atendimento do site.

## O que só você tem

- Vídeo curto de obra que queira dentro do filme (opcional; as fotos do site já servem).

## Filme montado (30/11)

- Composição em `filme/index.html` (HyperFrames 0.9.28, GSAP numa timeline pausada). Cenas: `s1` 0–14,6 (cenas 1 a 3, a mesma casa), `s2` 14,6–20,05 (passo 1), `s3` 20,05–26,35 (passo 2), `s4` 26,35–32,65 (prova), `s5` 32,65–46,5 (promessa, oferta e contato).
- Fotos reais em `filme/assets/img`: job story (siding-04, 06, 07) e uma por cidade no mapa (Windsor house7, Greeley decks-08, Berthoud house3-1, Longmont siding-15, Loveland door-1, Fort Collins house2-1).
- Fonte do site (Archivo) em `filme/assets/fonts/Archivo.woff2`.
- `check`: 3 erros esperados (1 do kit de helpers; 2 das polaroids empilhadas de propósito).
- Ainda sem trilha e sem efeitos sonoros.
- **Vento e tábua da S1 (30/11):** 8 faixas de vento e 6 folhas passam da esquerda para a direita sem parar, de 0 até a casa ser refeita (somem em 11,9). A tábua bate com o vento (0,45 / 1,25), descasca (1,95), solta com fumaça (2,45), cai e solta fumaça no chão (2,87), quica e fica lá até o siding novo cobrir. Código no bloco `VENTO DA CENA 1`; backup `backups/index.bak-antes-vento-e-tabua.html`.
- **Casa em obra na S3 (30/11):** opção B do /comparar `opcoes-obra3`: martelo bate duas vezes em cada peça (janelas 10,45/10,7 · porta 11,05/11,3 · deck 12,55/12,85) com faísca e poeira; rolo desce pintando o siding (11,9–12,65); os nomes Windows/Doors/Siding/Decks saíram e entrou a barra BUILDING 0→100% com 4 ícones que acendem (vira DONE em 12,85). Backup `backups/index.bak-antes-obra3-opcao-B.html`.
- **Texto da S3 (30/11):** opção B do /comparar `opcoes-texto3`, "Letras pregadas": o símbolo se desenha (8,9), cada letra de LIMA cai como tábua com faísca e poeira (9,2–9,72), INNOVATIONS LLC se digita (9,95); o "Done right." cai (12,85) e leva 4 pregos (13,0–13,36). Bloco `TEXTO DA CENA 3`; backup `backups/index.bak-antes-texto3-opcao-B.html`.
- **Velocidade 1,1x (30/11):** o filme inteiro toca 10% mais rápido (46,5 → 42,27 s). Os tempos escritos no código e neste roteiro continuam os da versão 1x; tempo real no estúdio = tempo do código ÷ 1,1. As falas usam `assets/audio/vo/sd63-110/` (ffmpeg `atempo=1.1`, mesmo tom; os takes originais continuam em `sd63/`). Bloco `VELOCIDADE` no fim do script; backup `backups/index.bak-antes-velocidade-1.1.html`.
- **Fundo das S1–S3 (30/11):** opção A do /comparar `opcoes-fundo1`, "Bairro à noite → amanhecer": estrelas piscando, lua crescente, morros e casas vizinhas com janelas acesas; chão de grama com fios que balançam com o vento e caminho de pedras até a porta. Em 11,9 (código) amanhece: estrelas e lua somem, janelas apagam, morros esquentam, grama fica verde. Bloco `FUNDO DA CENA 1`; backup `backups/index.bak-antes-fundo1-opcao-A.html`.
- **Passo 1 (30/11):** opção C do /comparar `opcoes-passo1`, "Mesa do orçamento": vista de cima de uma mesa de madeira com caneca soltando vapor; a folha de planta desliza (14,6), um lápis desenha a casa nela (15,0–15,9), a trena gira o carretel e o balão conta 0 → 40 ft (16,3), um lápis marca os checks da prancheta (17,6–18,2) e um carimbo de mão desce e bate o FREE (18,22–18,55). Texto em branco com sombra; o destaque do "free" virou amarelo com texto escuro (o cedar sumia na madeira). Backups `backups/index.bak-antes-passo1-opcao-C.html` e `backups/index.bak-antes-free-amarelo.html`.
- **Passo 1 → passo 2 na mesma mesa (01/12):** o passo 2 acontece na mesma mesa de madeira do passo 1, com a mesma caneca e vapor (o escurecimento do fim do passo 1 saiu). Em 19,25–19,9 (código) uma rajada de vento atravessa a mesa e leva a folha, a trena, a prancheta e o texto voando para a direita; a caneca treme e fica (opção C de `opcoes-mesa2`). As fotos viraram folhas de desenho creme com grade azul, moldura verde e "SHEET A-1/2/3"; cada uma é arremessada de fora da tela, gira, desliza pela madeira e balança ao parar (20,1 / 21,75 / 22,3; opção A de `opcoes-cards2`). Texto branco com sombra, destaque do "new" amarelo, "Colorado weather" em amarelo, sol perto da foto. Backups `backups/index.bak-antes-mesa-continua.html` e `backups/index.bak-antes-cards2-opcao-A.html`.
- **Vento da limpeza para a esquerda (01/12):** a rajada agora vai da direita para a esquerda e só passa abaixo da caneca (as linhas começam em y 580), então o café não é coberto. A folha, a casa desenhada e a trena saem juntas, como uma peça só (mesmo movimento e mesmo ponto de giro); a prancheta e o texto também saem pela esquerda. Backup `backups/index.bak-antes-vento-esquerda.html`.
- **Cena do mapa (01/12):** opção C do /comparar `opcoes-mapa1`, "Casas brotando": no "homes all across" (27,75–28,5, código) 30 casinhas brotam pelo mapa de oeste para leste; em cada cidade nasce um grupinho de casas cedar e uma etiqueta branca com o nome (Greeley com a etiqueta embaixo); Loveland tem casas e etiqueta escuras e HOME BASE. Um rio azul atravessa o mapa. Tempos das cidades, carimbo, texto, fotos e saída com zoom em Loveland iguais aos de antes. Backup `backups/index.bak-antes-mapa1-opcao-C.html`.
- **Cena da promessa (01/12):** opção C do /comparar `opcoes-promessa2` (mistura do bairro da `opcoes-promessa1` A com o teste do tempo da B), "Estações do ano". O bairro à noite tem estrelas, morros e casas vizinhas com janelas acesas. Tempos no código:
  - **Inverno (32,75):** a neve cai e deixa telhado, morros, chão e telhado dos vizinhos brancos.
  - **Primavera (33,6):** nuvens e chuva (33,75) lavam a neve (34,0).
  - **Verão (34,55):** amanhece, o sol sobe, morros e grama ficam verdes, as janelas dos vizinhos apagam e passarinhos cruzam o céu (34,85).
  - Os selos SNOW ✓ (33,4), RAIN ✓ (34,2) e SUN ✓ (34,95) acendem embaixo.
  - Um brilho passa na fachada (34,75), e BUILT TO LAST vira placa de madeira que cai e finca no gramado com poeira (35,1).
  - Texto e saída sem mudança. Backup `backups/index.bak-antes-promessa2-opcao-C.html`.
- **Cena da oferta (01/12):** opção B do /comparar `opcoes-oferta1`, "Entregue em mãos, na mesa". Volta a mesa de madeira dos passos 1 e 2, com caneca e vapor; a mesa sobe cobrindo o bairro (36,45, código). Uma mão traz a prancheta e sai (36,7–37,42). Um carimbo de mão desce, bate o FREE no "free" (37,35) e solta serragem. "today." em amarelo. Backup `backups/index.bak-antes-oferta1-opcao-B.html`. O fundo dos selos RAIN/SNOW/SUN da promessa ficou mais escuro (contraste do ✓ sobre a neve).
- **Mão nas folhas do passo 2 (01/12):** a mesma mão da oferta traz cada folha (SHEET A-1/2/3), presa na borda, coloca na mesa (20,3 / 21,95 / 22,5) e sai. A folha 2 vem pela direita, a 1 e a 3 pela esquerda. A mão é uma caixa do tamanho da folha com o mesmo movimento, por isso não descola. Backup `backups/index.bak-antes-mao-nas-folhas.html`.
- **Mão redesenhada (01/12):** a mão das folhas do passo 2 e da prancheta da oferta ganhou dedos com unhas, polegar para fora da palma, punho escuro, sombra no papel e dobras na manga. O movimento não mudou. Backup `backups/index.bak-antes-mao-nova.html`.
- **Mão maior (01/12):** a mão ficou 35% maior, e palma e polegar viraram uma peça só (o polegar sai da palma, sem ficar solto). Vale para as folhas do passo 2 e a prancheta da oferta. Backup `backups/index.bak-antes-mao-maior.html`.
- **Dedão em cima (01/12):** o polegar ficou menor e passou para o lado de cima da mão, colado na lateral, junto do indicador. Backup `backups/index.bak-antes-dedao-em-cima.html`.
- **Dedão mais para fora (01/12):** o polegar saiu mais da lateral de cima e aparece mais. Backup `backups/index.bak-antes-dedao-mais-fora.html`.
- **Mão e braço menores (01/12):** a escala da mão e do braço caiu de 1,35 para 1,05 (cerca de 22% menor), com o mesmo desenho e o mesmo movimento. Backup `backups/index.bak-antes-mao-menor.html`.
- **Mão: só palma e braço mais finos (01/12):** voltou ao tamanho anterior (dedos e dedão iguais), mas a palma afina até o punho, o punho ficou mais estreito e a manga mais fina (116 → 76 de largura no desenho). Backup da versão menor anterior: `backups/index.bak-antes-mao-menor.html`.
- **Final (01/12):** opção A do /comparar `opcoes-final1`, "O bairro à noite, casa acesa". O filme fecha como começou: noite com estrelas piscando, lua crescente, morros e vizinhos de janela acesa. A casa nova fica pequena no pé da tela (telhado verde-claro, para aparecer no céu escuro); janelas e luz da porta acendem quando o telefone toca (41,12–41,3, código). Uma estrela cadente passa com o Call now (44,15). Logo, número, selo e botão sem mudança de tempo. Backup `backups/index.bak-antes-final1-opcao-A.html`.
- **Deck caindo (01/12):** saiu a poeira que subia na tela toda na S2 ("Your home deserves better."). No lugar, em "A deck you're afraid to step on", o deck velho racha (3,75), a última perna range e quebra (deixa um toco) e tomba (4,05), o deck despenca para a direita derrubando a perna do meio (4,12), bate no chão com a mesma fumaça da tábua e quica (4,4), e fica caído até a casa se refazer. Tempos em código (1x). Backup `backups/index.bak-antes-deck-caindo.html`.
- **Efeitos sonoros (01/12):** 10 sons gerados no ElevenLabs (Text to Sound v3, fluxo kljbbHB4xi8jce81LWO3): vento, madeira estalando, tábua caindo, deck desabando, fumaça, martelo (cortado em 3 batidas), impacto, carimbo, whoosh (passada) e papel. Arquivos em `filme/assets/audio/sfx/` (pico normalizado em -3 dB, `_prep.json`). 50 deixas em `_cues.json`, geradas por `assets/audio/sfx/encaixar.mjs` (lista de eventos em tempo de código, start = evento/1,1 - pico, volume x0,65 sob a voz, faixas 20/21/22) e gravadas no index.html entre `<!-- EFEITOS -->` e `<!-- fim dos efeitos -->`. Para mudar um efeito, edite a lista do script e rode `node assets/audio/sfx/encaixar.mjs`. Backup `backups/index.bak-antes-efeitos.html`.

## Sons novos, efeitos mais baixos e música (01/12)
- S2: lápis riscando enquanto desenha a casa, trena abrindo (baixa), lápis em cada check do YOUR QUOTE.
- S4: cascata de sinos quando as casinhas cinzas enchem o mapa; um sino por cidade laranja, subindo de tom (sino, sino-b, sino-c, sino-d).
- S5: neve (SNOW), chuva no telhado (RAIN), passarinhos (SUN).
- Todos os efeitos 25% mais baixos (GERAL = .75 no encaixar.mjs). As faixas de efeito agora começam em 20 e abrem mais conforme a sobreposição.
- Música: assets/audio/musica/trilha-a.mp3 (ElevenLabs eleven_music_v2_5, 42 s, folk-pop acústico), volume 0.11, faixa 30. Alternativa: trilha-b.mp3.
- Correção: a prancheta da oferta começava parada na borda direita durante a saída da promessa; agora entra de fora da tela.
- Backup: backups/index.bak-antes-sons2.html

## Render 60 fps (01/12)
- filme/renders/lima-com-narracao-60fps.mp4 e lima-sem-narracao-60fps.mp4 (1080x1920, 60 fps, qualidade delivery).
- Sem narração: gerada só na hora do render (cópia do index.html sem as falas, música 0.2, apagada depois porque duas composições na pasta duplicam o áudio no estúdio); áudio normalizado depois para -14 LUFS.

## S4: Since 2000, de Fort Collins a Colorado Springs (01/12)
- Fala nova: *Since 2000, homes all across Colorado, from Fort Collins to Colorado Springs.* (take B, eleven_v4, atempo 1.1 → sd63-110/take06-colorado-b.mp3, 5,16 s, mesmo tamanho da antiga). Take A guardado.
- Tela: SINCE 2000, "Homes all across / Colorado"; rodapé final "Since 2000 · Licensed & Fully Insured".
- Mapa novo pela I-25: Loveland (home base) 28,75 · Greeley 29,15 · Longmont 29,45 · Denver 29,75 · Fort Collins 30,05 (na palavra) · rota cedar acende pela I-25 30,15–31,0 · Colorado Springs 31,0 (na palavra). Pikes Peak a oeste de Colorado Springs. Saíram Windsor e Berthoud.
- Sinos remarcados nos novos tempos + whoosh leve na rota.
- Backup: backups/index.bak-antes-colorado-2000.html
- Render v2 (01/12): renders/lima-com-narracao-60fps-v2.mp4 e lima-sem-narracao-60fps-v2.mp4.
