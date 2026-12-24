# Jogo de Futebol do Guilherme — Especificação

Jogo de futebol 3D, inspirado no FC 26, para 1 ou 2 jogadores no mesmo teclado.
Corre no browser (Chrome, Edge, Firefox) — basta abrir o ficheiro, não é preciso instalar nada.

## 1. Ecrã inicial (menu)

- **1 Jogador — contra o computador** (nível: fácil / médio / difícil)
- **1 Jogador — treino** (sem adversário, só contra o guarda-redes)
- **2 Jogadores** (um contra o outro no mesmo teclado)
- **Modo Penáltis** (desempate só de penáltis)
- Antes de cada jogo escolhe-se:
  - as equipas
  - o número de jogadores: **5v5, 7v7 ou 11v11**
  - quantos golos para ganhar (**primeiro a 3, 5 ou 7**)
  - fora de jogo: **ligado / desligado**

## 1b. Modos de jogo (já feitos)

- **Tecla 1: contra o computador.** O J1 joga com W A S D + F/G; o computador controla a equipa do J2.
  Carregar 1 outra vez muda o nível: **Fácil, Médio, Difícil** (velocidade, tempo de reação e pontaria).
- **Tecla 2: 2 jogadores** no mesmo teclado.
- O nível muda **toda a equipa do computador** (velocidade, reação, pontaria, roubos, guarda-redes).
  O Fácil ficou bastante mais fácil a pedido do Guilherme.
- **Tecla 3: 5 contra 5** · **Tecla 4: 11 contra 11** (4-3-3; cada equipa tem 11 jogadores com "i").

## 2. Controlos (só 2 botões — decidido pelo Guilherme)

| Ação                         | Jogador 1 | Jogador 2 |
|------------------------------|-----------|-----------|
| Andar                        | W A S D   | Setas     |
| Botão 1: com bola **passar** · sem bola **mudar de jogador** | F | K |
| Botão 2: com bola **rematar** (segurar = força) · sem bola **carrinho** | G | L |

- Correr é automático (não há tecla de sprint).
- O botão 2 só faz carrinho quando é o **adversário** que tem a bola. Com a bola solta ou com
  um colega, carrega o remate — dá para **rematar de primeira** quando a bola chega.
- O **guarda-redes é sempre controlado pelo computador**.
- **Botão 3 = fintas:** H para o J1, Ç para o J2. A finta depende da direção:
  sozinho = roleta · para a frente = lambreta · para o lado = elástico · para trás = arrastar ·
  2× = bicicleta · 2× + frente = cueca. Quem marca pode ficar desequilibrado (depende do drible).
- **Passe alto:** segurar o botão de passe (toque = rasteiro). Também serve para cruzar nos cantos e livres.
- **Guarda-redes com a bola nas mãos:** os adversários ficam a 80 e não há carrinhos contra ele;
  se estiver apertado, chuta para longe pelo ar.
- **Livres, lançamentos e cantos:** ninguém à frente da bola nem a menos de 40 dela.
- **Pontapé de saída:** quem está no meio-campo é obrigado a passar (decisão do Guilherme).
  Fica parado, aponta com as teclas de andar e passa com qualquer um dos dois botões;
  os adversários ficam fora do círculo central até ao passe.
- A força depende da distância (decisão do Guilherme): **muito perto** com força a mais a bola
  pode ir por cima da trave (~35%) ou dar golo; **de longe** chega fraca e o GR agarra;
  **de muito longe** pára antes da baliza.
- Força dos remates reduzida a pedido do Guilherme (o remate mais forte tem ~2/3 da força antiga)
  e a barra de força demora mais a encher.
- Nos **livres e penáltis** a câmara fica **atrás de quem bate**, a olhar para a baliza.
  Nos livres perto da área há **barreira** de 3 jogadores: a bola tem de passar por cima
  (às vezes bate na barreira; com força a mais vai por cima da trave).
- **Livre direto com efeito:** quem bate escolhe o efeito com o botão de fintas (H / Ç) ou com o
  analógico direito: sem efeito → curva para a direita → curva para a esquerda. Uma **linha amarela
  curva** mostra o início do caminho da bola, por cima da barreira, e a sombra dela no chão.
  A linha muda com a força que se está a carregar. Só mostra 70% do caminho: o fim adivinha-se.
- Fintas: ainda por decidir como fazer sem acrescentar teclas.

## 3. Câmara e visual

- **3D**, com **câmara de TV**: vista de lado, da bancada, a seguir a bola.
- Estádio à noite com holofotes, bancadas cheias de adeptos que saltam nos golos,
  placas de publicidade LED, balizas com rede, relva com riscas.
- Jogadores 3D simples (sem cara), com camisola, número nas costas, calções e meias.
- **No fundo do ecrã**: **nome do jogador em destaque** + **emblema dourado do PlayStyle**
  (J1 à esquerda, J2 à direita).
- Sons: público, palmas ritmadas, "uuuh" quando a bola passa perto, apito, chuto, grito de golo.
- Árbitro (mostra os cartões) e dois fiscais de linha (levantam a bandeira quando a bola sai).
- Depois de cada golo: festejo e **repetição em câmara lenta** com a câmara atrás da baliza
  (ESPAÇO para saltar). A rede abana quando a bola entra.
- O guarda-redes atira-se para o lado nos remates.
- Ecrã gigante no estádio com o resultado.
- O jogador vira-se aos poucos e vai dando toques na bola quando corre com ela.
- Bola com gomos de 5 e 6 lados; faz curva no ar, salta, trava na relva, bate nos jogadores e ressalta.
- Cabeceamentos com bolas altas.
- Narrador em português (voz do computador; tecla N liga/desliga). Só fala se o computador
  tiver uma voz em português instalada.
- Bancos de suplentes com treinadores; adeptos com bandeiras das duas equipas.
- Se o computador for lento, o jogo baixa a qualidade sozinho.

## 4. Equipas

Nomes reais e cores das camisolas (sem emblemas oficiais nem fotografias):

- **Clubes portugueses** (Benfica, Porto, Sporting, Braga, ...)
- **Grandes clubes europeus** (Real Madrid, Barcelona, Man City, Bayern, ...)
- **Seleções** (Portugal, Brasil, França, Argentina, ...)
- **Equipas inventadas** — o Guilherme escolhe nome e cores

Os jogadores têm o nome com **um "i" no fim do apelido** (ex.: Cristiano Ronaldoi), decisão do
Guilherme — como nos jogos de futebol antigos sem licença. Cada jogador tem um PlayStyle.

**19 equipas** (5 jogadores cada), escolhidas no ecrã inicial — J1 com **W/S**, J2 com **↑/↓**:
- Seleções: Portugal, França, Brasil, Argentina, Espanha, Inglaterra, Alemanha
- Clubes portugueses: Benfica, FC Porto, Sporting, SC Braga
- Clubes europeus: Real Madrid, Barcelona, Manchester City, Bayern, Liverpool, Paris SG
- Equipas inventadas: Guilherme FC (com o Guilherme.B e o Romeu) e Gonçalo FC (azul-celeste e branco, com o Gonçalo.B).
  O Guilherme.B e o Gonçalo.B têm 99 e são os únicos com carta especial colorida ao estilo FUTTIES
  (cor-de-rosa e roxo, com confettis e um brilho a passar).
  Os colegas deles são **lendas com carta ICON** (branco-pérola e dourado, 90–91):
  Guilherme FC — Yashini, Beckenbaueri, Maldinii, Romeu (também ICON), Cafui, Puyoli, Zidanei,
  Pirloi, Figoi, Ronaldinhoi; Gonçalo FC — Buffoni, Cannavaroi, Roberto Carlosi, Kakái, Lahmi,
  Ferdinandi, Xavii, Iniestai, Eusébioi, Henryi (lendas reais levam o "i", como os outros)

Se as camisolas forem parecidas, a segunda equipa joga com o equipamento alternativo.
Os plantéis mudam todas as épocas: alguns jogadores podem já ter mudado de clube.

Cada jogador tem uma **carta dourada ao estilo do FC** com classificação, posição e atributos
(RIT, REM, PAS, DRI, DEF, FIS; REF nos guarda-redes). Os atributos mudam mesmo o jogo:
velocidade, força e pontaria do remate, precisão do passe, duelos.
**Atenção:** os números são estimativas nossas, não são os números oficiais do FC 26.

## 4b. Estádios

Escolhe-se no ecrã inicial com as setas: Estádio da Luz, Estádio do Dragão, Estádio José Alvalade,
Santiago Bernabéu, Wembley (com o arco), Allianz Arena (faixa vermelha), Maracanã.
São inspirados nos verdadeiros (cores das cadeiras, telhado, dia/noite), não são cópias exatas.

## 4a. Realismo (aspeto e movimento)

- Jogadores com proporções de atleta (cabeça ≈ 1/7 da altura, cabeça oval), coxas e barrigas das
  pernas com forma de músculo, calções com duas pernas, meias até ao joelho, braços com músculo.
- Relva mais escura com textura fina de folhas; cantos do ecrã escurecidos como na TV.
- Movimento com peso: os jogadores demoram ~1 s a chegar à velocidade máxima, viram aos poucos
  (com a bola mais devagar) e abrandam nas curvas apertadas. Depois de uma finta arrancam com
  mais força. Ao acelerar inclinam-se para a frente.
- Remate: a perna vai atrás enquanto se carrega e depois chuta para a frente.

- **Corpos realistas (MakeHuman):** os jogadores, árbitros e treinadores usam um corpo humano a sério
  gerado com os dados do MakeHuman (makehuman.org): homem jovem e musculado, em três peles (clara, escura,
  asiática), com cara, olhos, sobrancelhas, cabelo (curto, rapado, topete, afro) e barba. O equipamento
  (camisola, calções, meias, botas, luvas do GR) fica um pouco afastado da pele para parecer pano.
  As animações do jogo mexem bonecos de controlo invisíveis e as rotações são copiadas para 13 ossos.
  Ficheiros: `modelo_humano.js` (gerado), `ferramentas/makehuman_corpo.py` e `ferramentas/makehuman_jogo.js`.
  Se `modelo_humano.js` não carregar, o jogo volta aos bonecos simples.

## 4b. Celebrações e narrador

- Depois de marcar, o jogador corre para a câmara e faz a **sua celebração**; a câmara desce e
  vai para perto dele. Celebrações das estrelas: Cristiano Ronaldoi **SIIIIUUUUU** (salta, dá meia
  volta e aterra de braços abertos), Mbappéi braços cruzados, Haalandi meditação, Messii dedos
  para o céu, Bellinghami braços abertos, Vinícius Júniori dança, **Guilherme.B avião**,
  **Gonçalo.B mortal para trás**. Os outros: de joelhos, murro no ar ou aos saltos.
- **Narrador homem e animado:** procura uma voz masculina em português (primeiro de Portugal,
  depois do Brasil). As vozes vêm do computador: se só houver voz de mulher, usa essa com o tom
  mais grave e o menu avisa. Fala mais depressa e com frases mais entusiasmadas.

## 4c. PlayStyles como no FC 26

- Cada jogador que existe no FC 26 tem os **PlayStyles, a classificação e os atributos verdadeiros**, tirados dos
  dados oficiais de classificações da EA com `ferramentas/playstyles_ea.py` (bloco `PS_FC26` no `equipas.js`).
  As lendas, os inventados e quem não está nesses dados ficam com os PlayStyles escolhidos por nós.
- Quando um PlayStyle entra em ação, o jogador faz o movimento dele (bicicleta, cabeceamento alto, calcanhar…)
  e os remates especiais deixam rasto (fogo no Power Shot, branco nos remates em curva).
- No menu, cada equipa mostra as suas estrelas (1 a 5), pela média dos 11 jogadores na escala do FC.

## 5. Regras

- O jogo dura **no máximo 2 minutos** (o relógio fica vermelho nos últimos 10 segundos).
  Acaba antes se alguém chegar a 5 golos. Quando o tempo acaba, o árbitro ainda espera
  por um remate que vai a caminho da baliza ou por um penálti marcado.
- **Empate no fim dos 2 minutos → penáltis:** 5 para cada equipa (batem os melhores primeiro);
  se continuar empatado, morte súbita. Os outros jogadores ficam no círculo central.
  Acaba logo que uma equipa já não consiga apanhar a outra. Bolinhas no placar:
  verde = golo, vermelho = falhou.
- **Faltas e cartões** (carrinho por trás ou falhado = falta; amarelo / vermelho)
- **Cantos e lançamentos laterais**
- **Fora de jogo** (pode ser desligado no menu)
- **Penáltis** — modo próprio no menu

## 6. PlayStyles (inspirados no FC 26)

Como no FC: cada jogador tem **vários PlayStyles**; 1 ou 2 são **PlayStyle+ (dourados, mais fortes)**
e os outros são normais (prateados). No jogo aparecem com o **nome oficial do FC** (em inglês).
Há 40 PlayStyles (lista em `equipas.js`, PLAYSTYLES_FC), todos com efeito no jogo.
Quando um entra em ação aparece o emblema por cima do jogador.
Os desenhos dos emblemas são nossos (os do FC são da EA). Os PlayStyles de cada jogador são uma
estimativa (não sabemos os exatos do FC 26).

| PlayStyle (no jogo) | O que faz |
|---|---|
| Remate Potente (Cristiano Ronaldoi) | Remate mais forte, mais rasteiro e mais certeiro mesmo com força máxima |
| Remate Colocado (Kylian Mbappéi) | Remate em arco que curva para o canto, muito difícil para o GR |
| Passe Incisivo (Bruno Fernandesi) | Passe em profundidade, para o espaço à frente do colega |
| Rápido (Nuno Mendesi) | Arranca mais depressa e corre mais |
| Muralha (Rúben Diasi, William Salibai) | Ganha os duelos de ombro, difícil tirar-lhe a bola |
| Carrinho (Theo Hernándezi) | Carrinhos chegam mais longe e quase não dão cartão |
| Intercetor (Aurélien Tchouaménii) | Lê os passes e corta-os |
| Reflexos (guarda-redes) | Mergulha mais longe e mais depressa |

### Lista original de ideias

Cada PlayStyle tem de mudar alguma coisa no jogo de verdade. Exemplos:

| PlayStyle       | Efeito no jogo |
|-----------------|----------------|
| Remate Potente  | Remate mais rápido |
| Remate Colocado | Remate em curva, mais difícil para o GR |
| Trivela         | Remate com a parte de fora do pé, curva ao contrário |
| Chapéu          | Remate por cima do guarda-redes |
| Rápido          | Velocidade máxima maior |
| Incansável      | Barra de sprint dura mais |
| Técnico         | Fintas mais eficazes |
| Passe Preciso   | Passes mais certeiros |
| Passe Longo     | Passes longos mais rápidos e precisos |
| Tiki-Taka       | Passes curtos de primeira mais rápidos |
| Carrinho        | Carrinhos roubam mais a bola e fazem menos faltas |
| Muralha         | Mais difícil tirar-lhe a bola |
| Intercetor      | Corta mais passes |
| Primeiro Toque  | Controla a bola melhor ao receber |

PlayStyles que dependem de cabeceamentos e bolas altas (ex: Cabeceamento Potente,
Fortaleza Aérea) só entram se o jogo tiver bola no ar — ver secção 8.

## 7. Extras

- **Sons**: apito, chuto, público, "GOLO!"
- **Repetição do golo**
- **Celebrações** depois de marcar
- **Estatísticas no fim**: remates, posse de bola, marcadores

## 8. Decisões técnicas e riscos

- Feito em **HTML + JavaScript** (canvas), sem instalar programas.
- **11v11 contra o computador** é a parte mais difícil: 21 jogadores controlados
  pelo computador precisam de saber onde se posicionar. Começamos por 5v5.
- **Plantéis reais mudam** todos os verões: os nomes vão ficar desatualizados
  com o tempo. Ficam num ficheiro à parte para ser fácil atualizar.
- **Bola no ar**: em vista de cima, a altura da bola é mostrada com uma sombra.
  Precisa disto para chapéus, cruzamentos e cabeceamentos.

## 9. Regra do guarda-redes (decidida pelo Guilherme)

O guarda-redes **defende se o remate não for potente nem colocado**:

| Remate                     | O GR defende |
|----------------------------|--------------|
| Fraco e ao meio            | quase sempre |
| Potente **ou** colocado    | às vezes (35%) |
| Potente **e** colocado     | raramente (10%) |

- **Potente** = segurar a tecla de rematar até a barra passar dos 70%.
- **Colocado** = rematar na diagonal (ex: D+W ou D+S) virado para a baliza → vai para o canto.

## 10. Plano por fases

1. **Fase 1** ✅ — campo, bola, 5v5, andar/passar/rematar, golos, placar, 2 jogadores
   - ✅ adiantado: carrinho, faltas, cartões amarelo/vermelho, livres, penáltis,
     cantos, lançamentos laterais, pontapés de baliza
2. **Fase 2** — computador a jogar (fácil/médio/difícil), menu
3. **Fase 3** — sprint, fintas
4. **Fase 4** — equipas reais, nomes, PlayStyles com efeito, painel no fundo do ecrã
5. **Fase 5** — 7v7 e 11v11, fora de jogo, modo penáltis, modo treino
6. **Fase 6** — sons, repetição, celebrações, estatísticas
