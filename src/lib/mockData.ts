import type { 
  Tenant, User, FeatureModule, NeuroCore, Agent, Contact, 
  Conversation, Message, BaseConhecimento, Synapse, Feedback 
} from '../types';

export const mockFeatureModules: FeatureModule[] = [
  {
    id: 'mod-1',
    key: 'MOD_LIVE_CHAT',
    name: 'Live Chat',
    description: 'Acesso ao sistema de chat em tempo real com clientes',
    icon: 'messages-square'
  },
  {
    id: 'mod-2',
    key: 'MOD_BASE_CONHECIMENTO',
    name: 'Base de Conhecimento',
    description: 'Gerenciamento de bases de conhecimento e synapses',
    icon: 'book'
  },
  {
    id: 'mod-3',
    key: 'MOD_PERSONALIZACAO',
    name: 'Personalização NeuroCore',
    description: 'Personalização de agentes de IA',
    icon: 'settings'
  },
  {
    id: 'mod-4',
    key: 'MOD_TREINAMENTO',
    name: 'Treinamento NeuroCore',
    description: 'Treinamento e testes do NeuroCore',
    icon: 'wand'
  },
  {
    id: 'mod-5',
    key: 'MOD_DASHBOARD',
    name: 'Dashboard',
    description: 'Visualização de métricas e KPIs',
    icon: 'gauge'
  }
];

export const mockNeuroCores: NeuroCore[] = [
  {
    id: 'nc-1',
    name: 'NeuroCore Imobiliário',
    description: 'IA especializada em atendimento imobiliário',
    niche: 'Imobiliário',
    apiUrl: 'https://api.example.com/neurocore/imobiliario',
    apiSecret: 'secret_imob_123',
    isActive: true,
    associatedAgents: ['agent-1', 'agent-2']
  },
  {
    id: 'nc-2',
    name: 'NeuroCore Vendas',
    description: 'IA especializada em vendas e conversão',
    niche: 'Vendas',
    apiUrl: 'https://api.example.com/neurocore/vendas',
    apiSecret: 'secret_vendas_456',
    isActive: true,
    associatedAgents: ['agent-1', 'agent-3']
  },
  {
    id: 'nc-3',
    name: 'NeuroCore Suporte',
    description: 'IA especializada em suporte técnico',
    niche: 'Suporte',
    apiUrl: 'https://api.example.com/neurocore/suporte',
    apiSecret: 'secret_suporte_789',
    isActive: true,
    associatedAgents: ['agent-2', 'agent-4']
  }
];

export const mockAgents: Agent[] = [
  {
    id: 'agent-1',
    name: 'Agente de Intenções',
    type: 'Reativo',
    function: 'Atendimento',
    gender: 'Feminino',
    persona: 'Sou uma assistente virtual focada em entender as necessidades dos clientes e direcioná-los adequadamente.',
    personalityTone: 'Profissional, empática e prestativa',
    communicationMedium: 'WhatsApp',
    objective: 'Identificar a intenção do cliente e encaminhar para o agente especializado',
    instructions: [
      {
        id: 'inst-1',
        title: 'Saudação Inicial',
        text: 'Sempre cumprimente o cliente de forma cordial',
        isActive: true,
        order: 1
      },
      {
        id: 'inst-2',
        title: 'Identificar Necessidade',
        text: 'Faça perguntas abertas para entender a necessidade',
        isActive: true,
        order: 2
      }
    ],
    limitations: [
      {
        id: 'lim-1',
        title: 'Não dar preços',
        text: 'Nunca informar valores ou preços diretamente',
        isActive: true,
        order: 1
      }
    ],
    conversationRoteiro: [
      {
        id: 'rot-1',
        title: 'Abertura',
        mainInstruction: 'Iniciar conversa com saudação',
        subTasks: [
          { id: 'sub-1', text: 'Apresentar-se' },
          { id: 'sub-2', text: 'Perguntar o nome do cliente' }
        ],
        isActive: true,
        order: 1
      }
    ],
    otherInstructions: 'Sempre manter tom profissional e respeitoso',
    isIntentAgent: true,
    associatedNeuroCores: ['nc-1', 'nc-2'],
    isActive: true
  },
  {
    id: 'agent-2',
    name: 'Agente de Vendas',
    type: 'Ativo',
    function: 'Vendas',
    gender: 'Masculino',
    persona: 'Sou um consultor de vendas experiente, focado em converter oportunidades.',
    personalityTone: 'Persuasivo, confiante e carismático',
    communicationMedium: 'WhatsApp',
    objective: 'Conduzir o cliente através do processo de vendas até o fechamento',
    instructions: [],
    limitations: [],
    conversationRoteiro: [],
    otherInstructions: '',
    isIntentAgent: false,
    associatedNeuroCores: ['nc-1', 'nc-2'],
    isActive: true
  },
  {
    id: 'agent-3',
    name: 'Agente de Suporte',
    type: 'Reativo',
    function: 'Pós-Venda',
    gender: 'Feminino',
    persona: 'Sou uma especialista em resolver problemas e ajudar os clientes.',
    personalityTone: 'Paciente, técnica e solucionadora',
    communicationMedium: 'WhatsApp',
    objective: 'Resolver dúvidas e problemas dos clientes',
    instructions: [],
    limitations: [],
    conversationRoteiro: [],
    otherInstructions: '',
    isIntentAgent: false,
    associatedNeuroCores: ['nc-3'],
    isActive: true
  },
  {
    id: 'agent-4',
    name: 'Agente de Pesquisa',
    type: 'Ativo',
    function: 'Pesquisa',
    gender: 'Masculino',
    persona: 'Sou um pesquisador focado em coletar feedback e insights.',
    personalityTone: 'Curioso, analítico e cordial',
    communicationMedium: 'WhatsApp',
    objective: 'Coletar informações e feedback dos clientes',
    instructions: [],
    limitations: [],
    conversationRoteiro: [],
    otherInstructions: '',
    isIntentAgent: false,
    associatedNeuroCores: ['nc-3'],
    isActive: true
  }
];

export const mockTenants: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'Imobiliária Prime',
    neurocoreId: 'nc-1',
    isActive: true,
    cnpj: '12.345.678/0001-90',
    phone: '(11) 98765-4321',
    responsibleTech: {
      name: 'João Silva',
      whatsapp: '(11) 98765-4321',
      email: 'joao@prime.com.br'
    },
    responsibleFinance: {
      name: 'Maria Santos',
      whatsapp: '(11) 98765-4322',
      email: 'maria@prime.com.br'
    },
    plan: 'Plano Empresarial'
  },
  {
    id: 'tenant-2',
    name: 'Loja Fashion Store',
    neurocoreId: 'nc-2',
    isActive: true,
    cnpj: '98.765.432/0001-10',
    phone: '(21) 97654-3210',
    responsibleTech: {
      name: 'Pedro Oliveira',
      whatsapp: '(21) 97654-3210',
      email: 'pedro@fashionstore.com.br'
    },
    responsibleFinance: {
      name: 'Ana Costa',
      whatsapp: '(21) 97654-3211',
      email: 'ana@fashionstore.com.br'
    },
    plan: 'Plano Profissional'
  },
  {
    id: 'tenant-3',
    name: 'Tech Support Pro',
    neurocoreId: 'nc-3',
    isActive: true,
    cnpj: '11.222.333/0001-44',
    phone: '(31) 96543-2109',
    responsibleTech: {
      name: 'Carlos Lima',
      whatsapp: '(31) 96543-2109',
      email: 'carlos@techsupport.com.br'
    },
    responsibleFinance: {
      name: 'Juliana Ferreira',
      whatsapp: '(31) 96543-2110',
      email: 'juliana@techsupport.com.br'
    },
    plan: 'Plano Enterprise'
  }
];

export const mockUsers: User[] = [
  {
    id: 'user-admin',
    tenantId: null,
    fullName: 'Administrador do Sistema',
    email: 'admin@livia.com.br',
    whatsappNumber: '(11) 99999-9999',
    role: 'super_admin',
    avatarUrl: '',
    modules: [],
    lastSignInAt: new Date().toISOString(),
    isActive: true
  },
  {
    id: 'user-1',
    tenantId: 'tenant-1',
    fullName: 'Roberto Almeida',
    email: 'roberto@prime.com.br',
    whatsappNumber: '(11) 98888-7777',
    role: 'usuario_cliente',
    avatarUrl: '',
    modules: ['MOD_LIVE_CHAT', 'MOD_BASE_CONHECIMENTO', 'MOD_PERSONALIZACAO', 'MOD_TREINAMENTO', 'MOD_DASHBOARD'],
    lastSignInAt: new Date().toISOString(),
    isActive: true
  },
  {
    id: 'user-2',
    tenantId: 'tenant-1',
    fullName: 'Fernanda Costa',
    email: 'fernanda@prime.com.br',
    whatsappNumber: '(11) 98888-6666',
    role: 'usuario_cliente',
    avatarUrl: '',
    modules: ['MOD_LIVE_CHAT', 'MOD_DASHBOARD'],
    lastSignInAt: new Date().toISOString(),
    isActive: true
  },
  {
    id: 'user-3',
    tenantId: 'tenant-2',
    fullName: 'Lucas Martins',
    email: 'lucas@fashionstore.com.br',
    whatsappNumber: '(21) 97777-5555',
    role: 'usuario_cliente',
    avatarUrl: '',
    modules: ['MOD_LIVE_CHAT', 'MOD_BASE_CONHECIMENTO', 'MOD_DASHBOARD'],
    lastSignInAt: new Date().toISOString(),
    isActive: true
  }
];

export const mockContacts: Contact[] = [
  {
    id: 'contact-1',
    tenantId: 'tenant-1',
    name: 'Cliente João da Silva',
    phone: '+5511987654321',
    lastInteraction: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    status: 'Com IA',
    customerDataExtracted: {
      interesse: 'Apartamento 3 quartos',
      orcamento: 'R$ 500.000',
      regiao: 'Zona Sul'
    }
  },
  {
    id: 'contact-2',
    tenantId: 'tenant-1',
    name: 'Cliente Maria Santos',
    phone: '+5511987654322',
    lastInteraction: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    status: 'Pausada',
    customerDataExtracted: {
      interesse: 'Casa',
      orcamento: 'R$ 800.000'
    }
  },
  {
    id: 'contact-3',
    tenantId: 'tenant-1',
    name: 'Cliente Pedro Oliveira',
    phone: '+5511987654323',
    lastInteraction: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    status: 'Aberto',
    customerDataExtracted: {}
  }
];

export const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    contactId: 'contact-1',
    tenantId: 'tenant-1',
    status: 'Conversando',
    iaActive: true,
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    overallFeedback: null
  },
  {
    id: 'conv-2',
    contactId: 'contact-2',
    tenantId: 'tenant-1',
    status: 'Pausada',
    iaActive: false,
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    overallFeedback: null
  },
  {
    id: 'conv-3',
    contactId: 'contact-3',
    tenantId: 'tenant-1',
    status: 'Conversando',
    iaActive: true,
    lastMessageAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    overallFeedback: null
  }
];

export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    conversationId: 'conv-1',
    senderType: 'customer',
    senderId: null,
    content: 'Olá, gostaria de informações sobre apartamentos',
    timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    feedback: null
  },
  {
    id: 'msg-2',
    conversationId: 'conv-1',
    senderType: 'ia',
    senderId: 'agent-1',
    content: 'Olá! Seja bem-vindo à Imobiliária Prime. Meu nome é Sofia e estou aqui para ajudá-lo. Poderia me informar quantos quartos você procura?',
    timestamp: new Date(Date.now() - 1000 * 60 * 9).toISOString(),
    feedback: null
  },
  {
    id: 'msg-3',
    conversationId: 'conv-1',
    senderType: 'customer',
    senderId: null,
    content: 'Procuro um apartamento de 3 quartos na zona sul',
    timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
    feedback: null
  },
  {
    id: 'msg-4',
    conversationId: 'conv-1',
    senderType: 'ia',
    senderId: 'agent-1',
    content: 'Perfeito! Temos ótimas opções de apartamentos de 3 quartos na zona sul. Qual seria sua faixa de orçamento?',
    timestamp: new Date(Date.now() - 1000 * 60 * 7).toISOString(),
    feedback: { type: 'like', text: 'Resposta muito útil!' }
  },
  {
    id: 'msg-5',
    conversationId: 'conv-1',
    senderType: 'customer',
    senderId: null,
    content: 'Até R$ 500.000',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    feedback: null
  }
];

export const mockBasesConhecimento: BaseConhecimento[] = [
  {
    id: 'base-1',
    tenantId: 'tenant-1',
    name: 'Base Imóveis Disponíveis',
    description: 'Catálogo de imóveis disponíveis para venda',
    neurocoreId: 'nc-1',
    isActive: true
  },
  {
    id: 'base-2',
    tenantId: 'tenant-1',
    name: 'Base FAQ',
    description: 'Perguntas frequentes sobre financiamento e documentação',
    neurocoreId: 'nc-1',
    isActive: true
  }
];

export const mockSynapses: Synapse[] = [
  {
    id: 'syn-1',
    baseConhecimentoId: 'base-1',
    tenantId: 'tenant-1',
    title: 'Apartamento 3 Quartos Jardins',
    description: 'Apartamento de 120m², 3 quartos, 2 vagas, próximo ao metrô',
    imageUrl: null,
    status: 'PUBLICANDO'
  },
  {
    id: 'syn-2',
    baseConhecimentoId: 'base-1',
    tenantId: 'tenant-1',
    title: 'Casa Condomínio Alphaville',
    description: 'Casa térrea, 4 quartos, piscina, churrasqueira',
    imageUrl: null,
    status: 'PUBLICANDO'
  },
  {
    id: 'syn-3',
    baseConhecimentoId: 'base-2',
    tenantId: 'tenant-1',
    title: 'Como funciona o financiamento?',
    description: 'Explicação completa sobre o processo de financiamento imobiliário',
    imageUrl: null,
    status: 'RASCUNHO'
  }
];

export const mockFeedbacks: Feedback[] = [
  {
    id: 'feedback-1',
    tenantId: 'tenant-1',
    userId: 'user-1',
    conversationId: 'conv-1',
    messageId: 'msg-4',
    feedbackType: 'like',
    feedbackText: 'Resposta muito útil!',
    feedbackStatus: 'Em Aberto',
    superAdminComment: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
  },
  {
    id: 'feedback-2',
    tenantId: 'tenant-1',
    userId: 'user-1',
    conversationId: 'conv-2',
    messageId: null,
    feedbackType: 'dislike',
    feedbackText: 'A IA não entendeu bem a pergunta do cliente',
    feedbackStatus: 'Em Aberto',
    superAdminComment: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString()
  }
];

export const seedData = {
  featureModules: mockFeatureModules,
  neuroCores: mockNeuroCores,
  agents: mockAgents,
  tenants: mockTenants,
  users: mockUsers,
  contacts: mockContacts,
  conversations: mockConversations,
  messages: mockMessages,
  basesConhecimento: mockBasesConhecimento,
  synapses: mockSynapses,
  feedbacks: mockFeedbacks
};

