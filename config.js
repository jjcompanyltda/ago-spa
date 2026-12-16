/* ─────────────────────────────────────────────────────────────────────────
   CONFIG · Àgò spa & bem viver
   Tudo o que muda sem mexer no resto do código fica aqui.
   ───────────────────────────────────────────────────────────────────────── */
window.CONFIG = {
  nome: "Àgò Spa & Bem Viver",

  whatsapp: {
    numero: "5531998000434", // só dígitos: DDI + DDD + número
    mensagens: {
      agendar: "Olá! Vim pelo site do Àgò spa & bem viver e gostaria de agendar um horário.",
      valores: "Olá! Vim pelo site do Àgò e gostaria de saber os valores dos rituais.",
      empresas: "Olá! Vim pelo site do Àgò e quero levar o spa para um evento da minha empresa.",
      cursos: "Olá! Vim pelo site do Àgò e quero saber das próximas turmas dos cursos.",
      vivencias: "Olá! Vim pelo site do Àgò e quero saber das próximas vivências de yoga e cerimônias Nixi Pae.",
      giftcard: "Olá! Vim pelo site do Àgò e quero presentear alguém com um Gift Card.",
      campanhas: "Olá! Quero saber das Campanhas Àgò para presentear em uma data especial.",
      ritual: "Olá! Vim pelo site do Àgò e quero agendar: {ritual}.", // {ritual} vira o nome do ritual
    },
  },

  instagram: "https://www.instagram.com/ago.spa/",


  // Abertura "a travessia": uma foto só da sala (leve para o celular), com aproximação suave pela rolagem
  travessia: {
    foto: "assets/img/sala-massagem-lilas.webp",
    foco: [0.3, 0.55], // ponto da foto que fica na tela e para onde a câmera se aproxima (x, y de 0 a 1)
    zoom: 0.2,         // quanto aproxima até o fim da travessia
  },

  intro: {
    mostrar: true,          // tela "com licença" ao abrir o site
    umaVezPorSessao: true,  // não repete ao navegar de volta na mesma aba
  },
};
