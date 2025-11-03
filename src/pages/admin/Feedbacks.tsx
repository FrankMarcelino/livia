import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Select } from '../../components/ui/select';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { StorageManager } from '../../lib/storage';
import type { Feedback, Message, Tenant, User } from '../../types';
import { formatDateTime } from '../../lib/utils';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { useToast } from '../../components/ui/toast';

export const AdminFeedbacks: React.FC = () => {
  const { addToast } = useToast();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [status, setStatus] = useState('');
  const [comment, setComment] = useState('');

  const feedbacks = StorageManager.getData<Feedback>('feedbacks');
  const tenants = StorageManager.getData<Tenant>('tenants');
  const users = StorageManager.getData<User>('users');
  const messages = StorageManager.getData<Message>('messages');

  const handleSave = () => {
    if (selectedFeedback) {
      StorageManager.updateItem<Feedback>('feedbacks', selectedFeedback.id, {
        feedbackStatus: status as any,
        superAdminComment: comment
      });
      setDetailsOpen(false);
      addToast({ title: 'Feedback atualizado com sucesso!' });
    }
  };

  return (
    <div>
      <PageHeader
        title="Gerenciar Feedbacks"
        description="Visualize e gerencie feedbacks de IA dos usuários"
      />

      <div className="p-6">
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {feedbacks.map((feedback) => {
                  const tenant = tenants.find(t => t.id === feedback.tenantId);
                  const user = users.find(u => u.id === feedback.userId);
                  return (
                    <TableRow key={feedback.id}>
                      <TableCell>{formatDateTime(feedback.createdAt)}</TableCell>
                      <TableCell>
                        {feedback.feedbackType === 'like' ? (
                          <ThumbsUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <ThumbsDown className="h-4 w-4 text-red-500" />
                        )}
                      </TableCell>
                      <TableCell>{tenant?.name || 'N/A'}</TableCell>
                      <TableCell>{user?.fullName || 'N/A'}</TableCell>
                      <TableCell>
                        <Badge
                          variant={feedback.feedbackStatus === 'Encerrado' ? 'default' : 'secondary'}
                        >
                          {feedback.feedbackStatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedFeedback(feedback);
                            setStatus(feedback.feedbackStatus);
                            setComment(feedback.superAdminComment || '');
                            setDetailsOpen(true);
                          }}
                        >
                          Ver Detalhes
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Details Modal */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-4xl" onClose={() => setDetailsOpen(false)}>
          <DialogHeader>
            <DialogTitle>Detalhes do Feedback</DialogTitle>
          </DialogHeader>
          {selectedFeedback && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label>Tipo de Feedback</Label>
                  <div className="flex items-center gap-2 mt-2">
                    {selectedFeedback.feedbackType === 'like' ? (
                      <><ThumbsUp className="h-5 w-5 text-green-500" /> <span>Like</span></>
                    ) : (
                      <><ThumbsDown className="h-5 w-5 text-red-500" /> <span>Dislike</span></>
                    )}
                  </div>
                </div>
                <div>
                  <Label>Feedback do Usuário</Label>
                  <p className="text-sm mt-2">{selectedFeedback.feedbackText || 'Sem comentário'}</p>
                </div>
                <div>
                  <Label>Status</Label>
                  <Select value={status} onChange={(e) => setStatus(e.target.value)} className="mt-2">
                    <option value="Em Aberto">Em Aberto</option>
                    <option value="Sendo Tratado">Sendo Tratado</option>
                    <option value="Encerrado">Encerrado</option>
                  </Select>
                </div>
                <div>
                  <Label>Comentários do Super Admin</Label>
                  <Textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="mt-2"
                    rows={4}
                    placeholder="Adicione seus comentários..."
                  />
                </div>
                <Button onClick={handleSave} className="w-full">
                  Salvar
                </Button>
              </div>
              <div className="border-l pl-6">
                <Label>Histórico da Conversa</Label>
                <div className="mt-4 space-y-3 max-h-[400px] overflow-y-auto scrollbar-thin">
                  {messages
                    .filter(m => m.conversationId === selectedFeedback.conversationId)
                    .map(msg => (
                      <div
                        key={msg.id}
                        className={`p-3 rounded-lg ${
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
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

