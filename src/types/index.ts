// Core Types for LIVIA Platform

export type UserRole = 'super_admin' | 'usuario_cliente';

export type ConversationStatus = 'Conversando' | 'Pausada' | 'Encerrada';
export type ContactStatus = 'Aberto' | 'Com IA' | 'Pausada' | 'Encerrada';
export type AgentType = 'Reativo' | 'Ativo';
export type AgentFunction = 'Atendimento' | 'Vendas' | 'Pós-Venda' | 'Pesquisa';
export type AgentGender = 'Masculino' | 'Feminino';
export type SynapseStatus = 'RASCUNHO' | 'INDEXANDO' | 'PUBLICANDO' | 'ERROR';
export type FeedbackType = 'like' | 'dislike';
export type FeedbackStatus = 'Em Aberto' | 'Sendo Tratado' | 'Encerrado';
export type SenderType = 'customer' | 'atendente' | 'ia';
export type Period = '7d' | '30d' | 'total';
export type ConversationSelection = 'ia_now' | 'paused_now' | 'all';

export interface Tenant {
  id: string;
  name: string;
  neurocoreId: string;
  isActive: boolean;
  cnpj: string;
  phone: string;
  responsibleTech: {
    name: string;
    whatsapp: string;
    email: string;
  };
  responsibleFinance: {
    name: string;
    whatsapp: string;
    email: string;
  };
  plan: string;
}

export interface User {
  id: string;
  tenantId: string | null;
  fullName: string;
  email: string;
  whatsappNumber: string;
  role: UserRole;
  avatarUrl: string;
  modules: string[];
  lastSignInAt: string | null;
  isActive: boolean;
}

export interface FeatureModule {
  id: string;
  key: string;
  name: string;
  description: string;
  icon: string;
}

export interface NeuroCore {
  id: string;
  name: string;
  description: string;
  niche: string;
  apiUrl: string;
  apiSecret: string;
  isActive: boolean;
  associatedAgents: string[];
}

export interface AgentInstruction {
  id: string;
  title: string;
  text: string;
  isActive: boolean;
  order: number;
}

export interface AgentLimitation {
  id: string;
  title: string;
  text: string;
  isActive: boolean;
  order: number;
}

export interface ConversationRoteiroSubTask {
  id: string;
  text: string;
}

export interface ConversationRoteiro {
  id: string;
  title: string;
  mainInstruction: string;
  subTasks: ConversationRoteiroSubTask[];
  isActive: boolean;
  order: number;
}

export interface Agent {
  id: string;
  name: string;
  type: AgentType;
  function: AgentFunction;
  gender: AgentGender | null;
  persona: string;
  personalityTone: string;
  communicationMedium: string;
  objective: string;
  instructions: AgentInstruction[];
  limitations: AgentLimitation[];
  conversationRoteiro: ConversationRoteiro[];
  otherInstructions: string;
  isIntentAgent: boolean;
  associatedNeuroCores: string[];
  isActive: boolean;
}

export interface Contact {
  id: string;
  tenantId: string;
  name: string;
  phone: string;
  lastInteraction: string;
  status: ContactStatus;
  customerDataExtracted: Record<string, any>;
}

export interface MessageFeedback {
  type: FeedbackType;
  text: string;
}

export interface ConversationFeedback {
  type: FeedbackType;
  text: string;
}

export interface Conversation {
  id: string;
  contactId: string;
  tenantId: string;
  status: ConversationStatus;
  iaActive: boolean;
  lastMessageAt: string;
  overallFeedback: ConversationFeedback | null;
}

export interface Message {
  id: string;
  conversationId: string;
  senderType: SenderType;
  senderId: string | null;
  content: string;
  timestamp: string;
  feedback: MessageFeedback | null;
}

export interface BaseConhecimento {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  neurocoreId: string;
  isActive: boolean;
}

export interface Synapse {
  id: string;
  baseConhecimentoId: string;
  tenantId: string;
  title: string;
  description: string;
  imageUrl: string | null;
  status: SynapseStatus;
}

export interface Feedback {
  id: string;
  tenantId: string;
  userId: string;
  conversationId: string;
  messageId: string | null;
  feedbackType: FeedbackType;
  feedbackText: string | null;
  feedbackStatus: FeedbackStatus;
  superAdminComment: string | null;
  createdAt: string;
}

export interface GlobalFilters {
  period: Period;
  conversationSelection: ConversationSelection;
}

