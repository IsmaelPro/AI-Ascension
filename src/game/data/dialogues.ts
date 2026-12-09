export interface DialogueLine {
  speaker: string
  text: string
}

export interface NPCDialogue {
  npcId: string
  lines: DialogueLine[]
  questCompleteText: string
}

export const dialogues: Record<string, NPCDialogue> = {
  oldWizard: {
    npcId: 'oldWizard',
    lines: [
      {
        speaker: 'Mago Aldric',
        text: 'Ah, um aventureiro! Bem-vindo ao Vilarejo da Floresta. Sou o Mago Aldric.',
      },
      {
        speaker: 'Mago Aldric',
        text: 'Para sobreviver neste mundo, você precisa dominar a arte dos Prompts.',
      },
      {
        speaker: 'Mago Aldric',
        text: 'Um prompt é uma instrução que você dá a uma IA. Quanto mais claro e específico, melhor a resposta.',
      },
      {
        speaker: 'Mago Aldric',
        text: 'Pense assim: se você pedir "faça um bolo", a IA vai adivinhar o que você quer. Mas se pedir "faça um bolo de chocolate com cobertura de morango para 8 pessoas", ela entende exatamente.',
      },
      {
        speaker: 'Mago Aldric',
        text: 'Um bom prompt tem: CONTEXTO (quem você é), INSTRUÇÃO (o que quer), e FORMATO (como quer a resposta).',
      },
      {
        speaker: 'Mago Aldric',
        text: 'Vá falar com a Bibliotecária Lyra. Ela vai te ensinar a estrutura completa de um prompt poderoso!',
      },
    ],
    questCompleteText: 'Você já sabe o básico! Agora vá aprender mais com a Lyra.',
  },

  librarian: {
    npcId: 'librarian',
    lines: [
      {
        speaker: 'Lyra, a Bibliotecária',
        text: 'Olá! O Mago Aldric me falou de você. Vou te ensinar a estrutura de um prompt eficiente.',
      },
      {
        speaker: 'Lyra, a Bibliotecária',
        text: 'Um prompt tem até 4 partes: PAPEL ("Você é um especialista em..."), CONTEXTO ("Estou desenvolvendo..."), INSTRUÇÃO ("Crie um...") e FORMATO ("Responda em tópicos").',
      },
      {
        speaker: 'Lyra, a Bibliotecária',
        text: 'Exemplo fraco: "Escreva sobre Python". Exemplo forte: "Você é um tutor de programação. Explique listas em Python para um iniciante. Use exemplos de código curtos e bullets."',
      },
      {
        speaker: 'Lyra, a Bibliotecária',
        text: 'Quanto mais contexto você dá, menos a IA precisa adivinhar — e menos ela erra.',
      },
      {
        speaker: 'Lyra, a Bibliotecária',
        text: 'Agora procure o Ferreiro Bran. Ele vai te mostrar técnicas avançadas de prompting!',
      },
    ],
    questCompleteText: 'Excelente! A estrutura de prompts está dominada. Vá ao Ferreiro Bran.',
  },

  blacksmith: {
    npcId: 'blacksmith',
    lines: [
      {
        speaker: 'Ferreiro Bran',
        text: '*bate o martelo* Hm! Outro aprendiz. Sento aqui pra te ensinar sobre Zero-shot e Few-shot.',
      },
      {
        speaker: 'Ferreiro Bran',
        text: 'Zero-shot: você não dá exemplo, só instrui. "Classifique este email como spam ou não spam: [email]".',
      },
      {
        speaker: 'Ferreiro Bran',
        text: 'Few-shot: você dá exemplos antes de pedir. "Email 1: promoção → spam. Email 2: reunião → não spam. Email 3: [novo email] →?"',
      },
      {
        speaker: 'Ferreiro Bran',
        text: 'Few-shot é muito mais poderoso. A IA aprende o padrão pelos seus exemplos e replica.',
      },
      {
        speaker: 'Ferreiro Bran',
        text: 'Tem também o Chain-of-Thought: você pede pra IA "pensar em voz alta". Adicione "pense passo a passo" e ela resolve problemas mais complexos.',
      },
      {
        speaker: 'Ferreiro Bran',
        text: 'O Guarda do Portal vai te explicar as técnicas finais. Mas cuidado — após ele, você enfrenta o Golem do Caos!',
      },
    ],
    questCompleteText: 'Zero-shot, Few-shot e Chain-of-Thought dominados! Vá ao Guarda do Portal.',
  },

  gateGuard: {
    npcId: 'gateGuard',
    lines: [
      {
        speaker: 'Guarda Theron',
        text: 'Pare! Ninguém passa sem demonstrar conhecimento. Mas primeiro, vou te ensinar o que você precisa saber.',
      },
      {
        speaker: 'Guarda Theron',
        text: 'Prompt negativo: diga o que você NÃO quer. "Explique sem usar jargões técnicos" é mais eficaz do que só "explique de forma simples".',
      },
      {
        speaker: 'Guarda Theron',
        text: 'Iteração: raramente o primeiro prompt é perfeito. Refine progressivamente. "Bom, mas agora seja mais conciso" ou "Adicione exemplos práticos".',
      },
      {
        speaker: 'Guarda Theron',
        text: 'Role prompting avançado: "Aja como um revisor crítico e encontre falhas no meu argumento". A IA muda completamente o comportamento com papéis específicos.',
      },
      {
        speaker: 'Guarda Theron',
        text: 'Você está pronto. Mas além do portal aguarda o Golem do Caos — ele testa tudo que você aprendeu. Derrote-o para avançar ao próximo reino!',
      },
    ],
    questCompleteText: 'Conhecimento completo! Enfrente o Golem do Caos para sair do vilarejo.',
  },
}
