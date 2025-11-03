# 🚀 LIVIA - Guia Rápido de Início

## Início Imediato

```bash
cd livia-app
npm install
npm run dev
```

Acesse: **http://localhost:5173**

## 👤 Usuários Para Testar

### Super Admin

**Administrador do Sistema** - Acesso total à plataforma admin

- Email: `admin@livia.com.br`
- Funcionalidades: Dashboard, Empresas, NeuroCores, Agentes, Feedbacks

### Usuários Cliente

**Roberto Almeida** - Todos os módulos habilitados

- Email: `roberto@prime.com.br`
- Empresa: Imobiliária Prime
- Acesso: Dashboard, Live Chat, Base de Conhecimento, Personalização, Treinamento

**Fernanda Costa** - Acesso limitado

- Email: `fernanda@prime.com.br`
- Empresa: Imobiliária Prime
- Acesso: Live Chat, Dashboard

**Lucas Martins** - Acesso moderado

- Email: `lucas@fashionstore.com.br`
- Empresa: Fashion Store
- Acesso: Live Chat, Base de Conhecimento, Dashboard

## 🎯 O Que Testar

### Como Super Admin

1. **Dashboard** → Visualize métricas gerais de todas as empresas
2. **Empresas** → Adicione uma nova empresa e gerencie usuários
3. **NeuroCores** → Crie um novo NeuroCore e associe agentes
4. **Agentes** → Adicione um novo agente de IA
5. **Feedbacks** → Visualize e gerencie feedbacks dos clientes

### Como Cliente (Roberto)

1. **Dashboard** → Veja as métricas da sua empresa
2. **Live Chat** →
   - Clique em um contato
   - Selecione uma conversa
   - Envie uma mensagem
   - Pause/Retome a IA
   - Dê feedback em uma mensagem (hover)
3. **Base de Conhecimento** →
   - Crie uma nova base
   - Adicione synapses
   - Publique uma synapse
4. **Personalização** →
   - Clique no "Agente de Intenções" (destacado)
   - Navegue pelas tabs
   - Edite a persona
5. **Treinamento** →
   - Faça uma pergunta
   - Veja as synapses utilizadas
   - Clique em uma synapse para editar

## 💡 Funcionalidades Especiais

### Confirmações de Segurança

Algumas ações requerem confirmação por texto:

- Inativar empresa: `confirmo inativar empresa`
- Inativar neurocore: `confirmo inativar neurocore`
- Remover synapse: `confirmo remover synapse`
- Excluir synapse: `confirmo excluir synapse`

### Persistência Local

- Todos os dados são salvos automaticamente no localStorage
- Suas alterações persistem entre sessões
- Para resetar os dados: Vá em "Meu Perfil" > "Recarregar dados de exemplo" (Super Admin)

### Layout Especial

- **Live Chat**: Sidebar fica colapsada automaticamente para maximizar espaço

## 🎨 Temas e Cores

- **Modo**: Dark mode exclusivo
- **Fonte**: Montserrat
- **Cores**:
  - Primary: Azul claro
  - Success: Verde
  - Warning: Amarelo
  - Destructive: Vermelho
  - IA Messages: Roxo
  - User Messages: Azul
  - Agent Messages: Verde

## 📱 Responsividade

A aplicação é responsiva! Teste em:

- Desktop (ideal para todas as funcionalidades)
- Tablet (layout adaptado)
- Mobile (navegação otimizada)

## 🔑 Atalhos de Teclado

- **Enter** no campo de mensagem do Live Chat → Envia mensagem
- **Enter** no campo de treinamento → Envia pergunta
- **Shift + Enter** → Nova linha (em campos de texto multi-linha)

## 📊 Dados Mock Incluídos

- 3 Empresas (Tenants)
- 4 Usuários (1 admin, 3 clientes)
- 3 NeuroCores
- 4 Agentes de IA
- 3 Contatos
- 3 Conversas
- 5+ Mensagens
- 2 Bases de Conhecimento
- 3 Synapses
- 2 Feedbacks

## 🛠️ Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia o servidor de desenvolvimento

# Build
npm run build        # Compila para produção
npm run preview      # Preview do build de produção

# Linting (se configurado)
npm run lint         # Verifica código
```

## 🐛 Solução de Problemas

### Porta já em uso?

```bash
# O Vite tentará a próxima porta disponível automaticamente
# Ou especifique uma porta:
npm run dev -- --port 3000
```

### Dados corrompidos?

1. Abra o console do navegador (F12)
2. Vá em "Application" > "Local Storage"
3. Limpe "livia_app_data"
4. Recarregue a página

### Tela em branco?

1. Verifique o console do navegador (F12)
2. Limpe o cache do navegador
3. Reinicie o servidor de desenvolvimento

## 📖 Próximos Passos

Após explorar a aplicação:

1. **Feedback de UX**: Anote melhorias de usabilidade
2. **Validação de Fluxos**: Teste todos os cenários de uso
3. **Design Review**: Valide cores, espaçamentos, tipografia
4. **Preparação para Backend**: Documente APIs necessárias

## 💬 Fluxo Recomendado de Teste

### Teste Completo (30min)

1. **Login** (1min)

   - Teste com Super Admin
   - Teste com Cliente

2. **Super Admin** (15min)

   - Dashboard: Visualize métricas
   - Empresas: Crie uma nova empresa
   - Usuários: Adicione um usuário à empresa
   - NeuroCores: Crie um NeuroCore
   - Agentes: Crie um agente
   - Feedbacks: Visualize detalhes

3. **Cliente** (15min)
   - Dashboard: Visualize suas métricas
   - Live Chat: Interaja com uma conversa
   - Base: Crie uma base e synapse
   - Personalização: Edite um agente
   - Treinamento: Teste a IA
   - Perfil: Atualize informações

---

## 🎉 Pronto para Começar!

A aplicação está completamente funcional e pronta para uso.
Explore, teste e valide a experiência do usuário!

**Dúvidas?** Consulte o README.md ou PROJECT_SUMMARY.md

Bom teste! 🚀✨
