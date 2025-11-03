import React, { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Select } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { StorageManager } from '../../lib/storage';
import { useApp } from '../../context/AppContext';
import type { Contact, Conversation, Message } from '../../types';
import { formatDateTime } from '../../lib/utils';
import { Play, Pause, ThumbsUp, ThumbsDown, Send } from 'lucide-react';
import { useToast } from '../../components/ui/toast';

export const LiveChat: React.FC = () => {
  const { currentUser } = useApp();
  const { addToast } = useToast();
  
  const [contactFilter, setContactFilter] = useState<'Abertas' | 'Com IA' | 'Pausadas' | 'Encerradas'>('Abertas');
  const [conversationFilter, setConversationFilter] = useState<'Conversando' | 'Todas'>('Conversando');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messageText, setMessageText] = useState('');
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackType, setFeedbackType] = useState<'like' | 'dislike'>('like');
  const [feedbackTarget, setFeedbackTarget] = useState<'message' | 'conversation'>('message');
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);

  const contacts = StorageManager.getData<Contact>('contacts').filter(c => c.tenantId === currentUser?.tenantId);
  const conversations = StorageManager.getData<Conversation>('conversations');
  const messages = StorageManager.getData<Message>('messages');

  const filteredContacts = contacts.filter(contact => {
    if (contactFilter === 'Abertas') return contact.status === 'Aberto';
    if (contactFilter === 'Com IA') return contact.status === 'Com IA';
    if (contactFilter === 'Pausadas') return contact.status === 'Pausada';
    if (contactFilter === 'Encerradas') return contact.status === 'Encerrada';
    return true;
  }).sort((a, b) => new Date(b.lastInteraction).getTime() - new Date(a.lastInteraction).getTime());

  const contactConversations = selectedContact
    ? conversations.filter(c => c.contactId === selectedContact.id)
    : [];

  const filteredConversations = contactConversations.filter(conv => {
    if (conversationFilter === 'Conversando') return conv.status === 'Conversando';
    return true;
  });

  const conversationMessages = selectedConversation
    ? messages.filter(m => m.conversationId === selectedConversation.id)
    : [];

  const handlePauseIA = () => {
    if (selectedConversation) {
      StorageManager.updateItem<Conversation>('conversations', selectedConversation.id, { iaActive: false, status: 'Pausada' });
      addToast({ title: 'IA pausada nesta conversa' });
    }
  };

  const handleResumeIA = () => {
    if (selectedConversation) {
      StorageManager.updateItem<Conversation>('conversations', selectedConversation.id, { iaActive: true, status: 'Conversando' });
      addToast({ title: 'IA retomada nesta conversa' });
    }
  };

  const handleSendMessage = () => {
    if (!selectedConversation || !messageText.trim()) return;
    
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      conversationId: selectedConversation.id,
      senderType: 'atendente',
      senderId: currentUser?.id || null,
      content: messageText,
      timestamp: new Date().toISOString(),
      feedback: null
    };
    StorageManager.addItem('messages', newMessage);
    setMessageText('');
    addToast({ title: 'Mensagem enviada!' });
  };

  const openFeedback = (type: 'like' | 'dislike', target: 'message' | 'conversation', messageId?: string) => {
    setFeedbackType(type);
    setFeedbackTarget(target);
    setSelectedMessageId(messageId || null);
    setFeedbackText('');
    setFeedbackOpen(true);
  };

  const handleSubmitFeedback = () => {
    if (!selectedConversation) return;

    if (feedbackTarget === 'message' && selectedMessageId) {
      StorageManager.updateItem<Message>('messages', selectedMessageId, {
        feedback: { type: feedbackType, text: feedbackText }
      });
    } else {
      StorageManager.updateItem<Conversation>('conversations', selectedConversation.id, {
        overallFeedback: { type: feedbackType, text: feedbackText }
      });
    }

    setFeedbackOpen(false);
    addToast({ title: 'Feedback enviado!' });
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Column 1: Contacts */}
      <div className="w-64 border-r border-border bg-card flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold mb-2">Contatos</h3>
          <Select value={contactFilter} onChange={(e) => setContactFilter(e.target.value as any)}>
            <option value="Abertas">Abertas</option>
            <option value="Com IA">Com IA</option>
            <option value="Pausadas">Pausadas</option>
            <option value="Encerradas">Encerradas</option>
          </Select>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {filteredContacts.map(contact => (
            <div
              key={contact.id}
              onClick={() => { setSelectedContact(contact); setSelectedConversation(null); }}
              className={`p-3 border-b border-border cursor-pointer hover:bg-accent transition-colors ${
                selectedContact?.id === contact.id ? 'bg-accent' : ''
              }`}
            >
              <p className="font-medium text-sm">{contact.name}</p>
              <p className="text-xs text-muted-foreground truncate">{contact.phone}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">{contact.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Column 2: Conversations */}
      <div className="w-64 border-r border-border bg-card flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold mb-2">Conversas</h3>
          <Select value={conversationFilter} onChange={(e) => setConversationFilter(e.target.value as any)}>
            <option value="Conversando">Conversando</option>
            <option value="Todas">Todas as Conversas</option>
          </Select>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {filteredConversations.map(conv => (
            <div
              key={conv.id}
              onClick={() => setSelectedConversation(conv)}
              className={`p-3 border-b border-border cursor-pointer hover:bg-accent transition-colors ${
                selectedConversation?.id === conv.id ? 'bg-accent' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <Badge variant={conv.iaActive ? 'default' : 'secondary'} className="text-xs">
                  {conv.iaActive ? 'IA Ativa' : 'IA Pausada'}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{formatDateTime(conv.lastMessageAt)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Column 3: Messages */}
      <div className="flex-1 flex flex-col bg-background">
        {selectedConversation ? (
          <>
            <div className="p-4 border-b border-border bg-card flex items-center justify-between">
              <h3 className="font-semibold">Conversa</h3>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openFeedback('like', 'conversation')}
                >
                  <ThumbsUp className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openFeedback('dislike', 'conversation')}
                >
                  <ThumbsDown className="h-4 w-4" />
                </Button>
                {selectedConversation.iaActive ? (
                  <Button size="sm" variant="outline" onClick={handlePauseIA}>
                    <Pause className="h-4 w-4 mr-2" />
                    Pausar IA
                  </Button>
                ) : (
                  <Button size="sm" variant="default" onClick={handleResumeIA}>
                    <Play className="h-4 w-4 mr-2" />
                    Retomar IA
                  </Button>
                )}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {conversationMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.senderType === 'customer' ? 'justify-start' : 'justify-end'} group`}
                >
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      msg.senderType === 'customer'
                        ? 'bg-blue-500/10'
                        : msg.senderType === 'ia'
                        ? 'bg-purple-500/10'
                        : 'bg-green-500/10'
                    }`}
                  >
                    <div className="text-xs text-muted-foreground mb-1">
                      {msg.senderType === 'customer' ? 'Cliente' : msg.senderType === 'ia' ? 'IA' : 'Atendente'}
                    </div>
                    <p className="text-sm">{msg.content}</p>
                    <p className="text-xs text-muted-foreground mt-1">{formatDateTime(msg.timestamp)}</p>
                    {msg.senderType === 'ia' && (
                      <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="sm" variant="ghost" onClick={() => openFeedback('like', 'message', msg.id)}>
                          <ThumbsUp className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => openFeedback('dislike', 'message', msg.id)}>
                          <ThumbsDown className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-border bg-card">
              <div className="flex gap-2">
                <Textarea
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Digite sua mensagem..."
                  rows={2}
                  className="flex-1"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <Button onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            Selecione uma conversa para visualizar
          </div>
        )}
      </div>

      {/* Column 4: Customer Data */}
      <div className="w-64 border-l border-border bg-card flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold">Dados do Cliente</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
          {selectedContact ? (
            <>
              <div>
                <p className="text-xs text-muted-foreground">Nome</p>
                <p className="text-sm font-medium">{selectedContact.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Telefone</p>
                <p className="text-sm font-medium">{selectedContact.phone}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Status</p>
                <Badge className="mt-1">{selectedContact.status}</Badge>
              </div>
              {Object.keys(selectedContact.customerDataExtracted).length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Dados Extraídos pela IA</p>
                  {Object.entries(selectedContact.customerDataExtracted).map(([key, value]) => (
                    <div key={key} className="mb-2">
                      <p className="text-xs text-muted-foreground">{key}</p>
                      <p className="text-sm">{String(value)}</p>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Selecione um contato</p>
          )}
        </div>
      </div>

      {/* Feedback Modal */}
      <Dialog open={feedbackOpen} onOpenChange={setFeedbackOpen}>
        <DialogContent onClose={() => setFeedbackOpen(false)}>
          <DialogHeader>
            <DialogTitle>Enviar Feedback</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {feedbackType === 'like' ? (
                <><ThumbsUp className="h-5 w-5 text-green-500" /> <span>Feedback Positivo</span></>
              ) : (
                <><ThumbsDown className="h-5 w-5 text-red-500" /> <span>Feedback Negativo</span></>
              )}
            </div>
            <Textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Descreva seu feedback..."
              rows={4}
            />
            <Button onClick={handleSubmitFeedback} className="w-full">
              Enviar Feedback
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

