# Àgò spa & bem viver · site

Site cinematográfico estático (HTML, CSS e JS, sem build) do **Àgò spa & bem viver**, no São Bento, em Belo Horizonte.

**Conceito:** *Àgò, com licença, você pode entrar.* Em iorubá, *àgò* é o pedido de licença para entrar num espaço. O site é a travessia da rua até a sala silenciosa.

**Manual de marca:** o site segue o manual da Àgò. Cores só da paleta oficial: jabuticaba `#49325a` e creme `#d7c5b1` (principais), petróleo `#32465a` (secundária), além de branco. Títulos em **Portal** (caixa alta, fina), subtítulos em **Open Sauce One Bold** e texto em **Open Sauce One**. A ilustração dos ramos de jabuticaba entra em tons de cinza a 23%. A logo usada é sempre a oficial (horizontal no topo e no rodapé, vertical na abertura, ícone na aba do navegador).

**Fonte Portal:** é paga e não está no projeto. Enquanto o arquivo licenciado não chega, os títulos usam a Raleway fina. Para ativar a Portal, coloque `portal.woff2` em `assets/fonts/` e acrescente `url("assets/fonts/portal.woff2") format("woff2")` na regra `@font-face` da Portal, no topo do `estilo.css`.

**Preços:** o site não mostra valores. Tudo é negociado pelo WhatsApp.

## O que tem

| Parte | Como funciona |
|---|---|
| Intro "com licença" | O símbolo se desenha em traço, a esfera cai e assenta, "Àgò" aparece letra por letra e a página abre em íris. Aparece uma vez por sessão (`CONFIG.intro`). |
| Hero 3D | `hero3d.js` (Three.js 0.160.0 via CDN): esfera berinjela pendurada por um fio balançando como pêndulo, anel e pétalas girando, chama âmbar que ilumina a esfera, fumaça e poeira de luz. O mouse inclina o pêndulo. A animação pausa fora da tela, respeita `prefers-reduced-motion` e mostra o símbolo em SVG se não houver WebGL. |
| A travessia | Foto da sala (`assets/img/sala-massagem-lilas.webp`) com aproximação suave pela rolagem, poeira de luz, uma porta de madeira que se abre e 3 momentos de texto. |
| Massagens | Título editorial gigante com fotos soltas em paralaxe e o cardápio; ao passar o mouse num ritual, a foto ao lado troca. Cada linha abre o WhatsApp já citando o ritual. |
| Day Spa | Os 6 circuitos (Pérola, Jaspe, Turmalina, Diamante, Topázio Imperial, Rubi), fotos do ritual e os cartões "Também no Àgò". Cada pedra vira uma esfera na sua cor dentro do anel. |
| Ayurveda | Mesmo formato editorial de Massagens, com os rituais ayurvédicos. |
| Corporativo | Fotos dos eventos, frase-manifesto entre as fotos e os 3 passos do atendimento. |
| Cursos | Fotos das turmas e botão para perguntar as próximas datas no WhatsApp. |
| Faixas de fotos | Em Massagens, Corporativo e Cursos, uma faixa de fotos corre na horizontal conforme a rolagem (`.fita`). No celular, cada ritual do cardápio ganha a miniatura da sua foto. |
| O espaço | Galeria horizontal que corre com a rolagem. |
| Sua visita | Os 4 passos da visita trocam a foto ou o vídeo fixo ao lado. |
| Extras | Respiração guiada (4 · 4 · 6), som ambiente por Web Audio (desligado por padrão), cursor com halo âmbar, cards com tilt 3D, grão de filme, WhatsApp flutuante com menu. |

## Editar

Tudo o que muda sem mexer no código fica em **`config.js`**:

- `whatsapp.numero` e as mensagens de cada botão (agendar, valores, empresas, cursos, ritual)
- `intro.mostrar` / `intro.umaVezPorSessao`

Textos, avaliações e perguntas frequentes estão direto no `index.html`.

## Rodar localmente

```bash
python3 -m http.server 8080
# abra http://localhost:8080   (?intro=0 pula a abertura)
```

## Publicar na Vercel

Importe o repositório em vercel.com → *Add New Project*. O projeto não tem build e o diretório de saída é a raiz. O `vercel.json` já configura o cache dos assets.

## Arquivos

```
index.html      estrutura, copy, SEO e JSON-LD (DaySpa)
estilo.css      tokens de cor/tipo, temas (noite, claro, berinjela) e componentes
app.js          intro, travessia, galeria, visita, carrossel, respiração, som, WhatsApp
hero3d.js       cena 3D do hero
config.js       configurações editáveis
assets/         logo-horizontal.png, logo-vertical.png (tiradas do manual em PDF), simbolo-oficial.png: logo oficial, usada como máscara
                para herdar a cor; fonts/ (Open Sauce One, OFL); og.jpg; img/ (fotos e ilustrações); video/
```

Fotos e vídeos são do próprio espaço. A abertura "a travessia" foi gerada a partir de uma foto real da sala de massagem (Nano Banana 2.1 + Veo 3.1 Lite, via OpenRouter).
