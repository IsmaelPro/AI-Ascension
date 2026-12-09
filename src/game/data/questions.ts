export interface Question {
  id: string
  text: string
  options: string[]
  correct: number  // index of correct option
  explanation: string
}

export const villageQuestions: Question[] = [
  {
    id: 'v1',
    text: 'O que é um "prompt" no contexto de IA?',
    options: [
      'Um arquivo de configuração da IA',
      'Uma instrução ou entrada de texto dada à IA',
      'O nome do modelo de linguagem',
      'Um tipo de dado de treinamento',
    ],
    correct: 1,
    explanation: 'Um prompt é a instrução que você fornece à IA. É a entrada que guia o modelo a gerar a resposta desejada.',
  },
  {
    id: 'v2',
    text: 'Qual das opções é um prompt mais eficiente?',
    options: [
      '"Fale sobre marketing"',
      '"O que é marketing?"',
      '"Você é um especialista em marketing digital. Liste 5 estratégias para aumentar engajamento no Instagram para uma loja de roupas. Use bullets e seja direto."',
      '"Marketing digital para Instagram"',
    ],
    correct: 2,
    explanation: 'Um bom prompt inclui papel (especialista), contexto (loja de roupas), instrução clara (5 estratégias) e formato (bullets).',
  },
  {
    id: 'v3',
    text: 'O que é "Zero-shot prompting"?',
    options: [
      'Dar vários exemplos antes de fazer a pergunta',
      'Pedir à IA para pensar passo a passo',
      'Fazer a instrução sem fornecer exemplos',
      'Usar temperatura zero no modelo',
    ],
    correct: 2,
    explanation: 'Zero-shot significa que você instrui a IA sem fornecer exemplos prévios. A IA usa apenas seu treinamento para responder.',
  },
  {
    id: 'v4',
    text: 'O que é "Few-shot prompting"?',
    options: [
      'Usar poucos tokens no prompt',
      'Fornecer exemplos de entrada e saída antes da tarefa real',
      'Fazer prompts curtos e objetivos',
      'Limitar a resposta a poucas palavras',
    ],
    correct: 1,
    explanation: 'Few-shot: você dá alguns exemplos do padrão desejado antes de pedir a tarefa real. Isso guia a IA a replicar o padrão.',
  },
  {
    id: 'v5',
    text: 'O que acontece quando você adiciona "pense passo a passo" ao seu prompt?',
    options: [
      'A IA responde mais rápido',
      'A IA usa menos tokens',
      'A IA externaliza o raciocínio, melhorando problemas complexos (Chain-of-Thought)',
      'A IA formata a resposta em tópicos',
    ],
    correct: 2,
    explanation: 'Chain-of-Thought: ao pedir que a IA "pense passo a passo", ela decompõe o problema e chega a respostas mais precisas em tarefas complexas.',
  },
  {
    id: 'v6',
    text: 'Qual é a função do "Papel" (Role) em um prompt?',
    options: [
      'Definir o tamanho da resposta',
      'Dizer à IA qual tom e expertise ela deve assumir',
      'Listar os tópicos a serem abordados',
      'Especificar o idioma da resposta',
    ],
    correct: 1,
    explanation: '"Você é um especialista em X" altera profundamente o comportamento da IA. Ela assume a perspectiva e o conhecimento do papel definido.',
  },
  {
    id: 'v7',
    text: 'O que é "iteração" em Engenharia de Prompt?',
    options: [
      'Repetir o mesmo prompt várias vezes',
      'Usar loops no código',
      'Refinar progressivamente o prompt com base nas respostas obtidas',
      'Criar variações aleatórias do prompt',
    ],
    correct: 2,
    explanation: 'Raramente o primeiro prompt é perfeito. Iteração é o processo de refinar o prompt progressivamente: "Bom, mas agora seja mais conciso" ou "Adicione exemplos".',
  },
  {
    id: 'v8',
    text: 'Para que serve um "prompt negativo"?',
    options: [
      'Para fazer a IA responder de forma negativa',
      'Para indicar o que você NÃO quer na resposta',
      'Para testar os limites da IA',
      'Para reduzir o custo de tokens',
    ],
    correct: 1,
    explanation: 'Prompts negativos são explícitos sobre o que evitar. "Responda sem usar jargões técnicos" é mais eficaz do que apenas "seja simples".',
  },
  {
    id: 'v9',
    text: 'Qual elemento do prompt define COMO a resposta deve ser apresentada?',
    options: [
      'Papel (Role)',
      'Contexto',
      'Instrução',
      'Formato',
    ],
    correct: 3,
    explanation: 'O Formato define a estrutura da resposta: "em bullets", "em tabela", "em código", "em 3 parágrafos". Sem isso, a IA escolhe a estrutura por conta própria.',
  },
  {
    id: 'v10',
    text: 'Qual afirmação sobre Engenharia de Prompt é CORRETA?',
    options: [
      'Prompts mais longos são sempre melhores',
      'A IA sempre entende o que você quer dizer, mesmo sem contexto',
      'Fornecer contexto e exemplos torna os resultados mais previsíveis e precisos',
      'Apenas engenheiros conseguem criar bons prompts',
    ],
    correct: 2,
    explanation: 'Contexto e exemplos reduzem a ambiguidade. A IA trabalha com probabilidade — quanto mais você guia, mais previsível e útil é a resposta.',
  },
]
