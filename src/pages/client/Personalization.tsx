import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { StorageManager } from '../../lib/storage';
import { useApp } from '../../context/AppContext';
import type { Agent, NeuroCore } from '../../types';
import { Brain, Bot } from 'lucide-react';
import { useToast } from '../../components/ui/toast';

export const ClientPersonalization: React.FC = () => {
  const { currentUser } = useApp();
  const { addToast } = useToast();
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Partial<Agent>>({});

  const tenant = StorageManager.getData<any>('tenants').find(t => t.id === currentUser?.tenantId);
  const neuroCore = StorageManager.getData<NeuroCore>('neuroCores').find(nc => nc.id === tenant?.neurocoreId);
  const agents = StorageManager.getData<Agent>('agents').filter(a =>
    neuroCore?.associatedAgents.includes(a.id)
  );

  const handleSave = (field: string) => {
    if (selectedAgent) {
      StorageManager.updateItem('agents', selectedAgent.id, { [field]: form[field as keyof Agent] });
      addToast({ title: 'Alterações salvas!' });
    }
  };

  const openPersonalization = (agent: Agent) => {
    setSelectedAgent(agent);
    setForm(agent);
    setModalOpen(true);
  };

  return (
    <div>
      <PageHeader
        title="Personalização NeuroCore"
        description={`Personalize os agentes do ${neuroCore?.name || 'NeuroCore'}`}
      />

      <div className="p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {agents.map(agent => (
            <Card
              key={agent.id}
              className={`cursor-pointer hover:border-primary transition-colors ${
                agent.isIntentAgent ? 'border-2 border-primary' : ''
              }`}
              onClick={() => openPersonalization(agent)}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{agent.name}</CardTitle>
                  {agent.isIntentAgent ? <Brain className="h-5 w-5 text-primary" /> : <Bot className="h-5 w-5" />}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 text-sm">
                  <p className="text-muted-foreground">
                    <strong>Tipo:</strong> {agent.type}
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Função:</strong> {agent.function}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Personalization Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto scrollbar-thin" onClose={() => setModalOpen(false)}>
          <DialogHeader>
            <DialogTitle>Personalizar {selectedAgent?.name}</DialogTitle>
          </DialogHeader>
          {selectedAgent && (
            <Tabs defaultValue="geral" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="geral">Geral</TabsTrigger>
                <TabsTrigger value="persona">Persona</TabsTrigger>
                <TabsTrigger value="comportamento">Comportamento</TabsTrigger>
                <TabsTrigger value="instrucoes">Instruções</TabsTrigger>
              </TabsList>

              <TabsContent value="geral" className="space-y-4">
                <div className="grid gap-2">
                  <Label>Tipo do Agente</Label>
                  <Input value={selectedAgent.type} disabled />
                </div>
                <div className="grid gap-2">
                  <Label>Nome do Agente</Label>
                  <Input
                    value={form.name || ''}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Sexo do Agente</Label>
                  <select
                    value={form.gender || ''}
                    onChange={(e) => setForm({ ...form, gender: e.target.value as any })}
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
                  >
                    <option value="">Selecione...</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Feminino">Feminino</option>
                  </select>
                </div>
                <div className="grid gap-2">
                  <Label>Meio de Comunicação</Label>
                  <Input
                    value={form.communicationMedium || ''}
                    onChange={(e) => setForm({ ...form, communicationMedium: e.target.value })}
                  />
                </div>
                <Button onClick={() => handleSave('name')} className="w-full">Salvar</Button>
              </TabsContent>

              <TabsContent value="persona" className="space-y-4">
                <div className="grid gap-2">
                  <Label>{selectedAgent.isIntentAgent ? 'Prompt' : 'Persona'}</Label>
                  <Textarea
                    value={form.persona || ''}
                    onChange={(e) => setForm({ ...form, persona: e.target.value })}
                    rows={10}
                  />
                </div>
                <Button onClick={() => handleSave('persona')} className="w-full">Salvar</Button>
              </TabsContent>

              <TabsContent value="comportamento" className="space-y-4">
                <div className="grid gap-2">
                  <Label>Personalidade e Tom de Voz</Label>
                  <Textarea
                    value={form.personalityTone || ''}
                    onChange={(e) => setForm({ ...form, personalityTone: e.target.value })}
                    rows={4}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Objetivo das Conversas</Label>
                  <Textarea
                    value={form.objective || ''}
                    onChange={(e) => setForm({ ...form, objective: e.target.value })}
                    rows={4}
                  />
                </div>
                <Button onClick={() => handleSave('personalityTone')} className="w-full">Salvar</Button>
              </TabsContent>

              <TabsContent value="instrucoes" className="space-y-4">
                <div className="space-y-2">
                  <Label>Instruções</Label>
                  <div className="space-y-2 max-h-[400px] overflow-y-auto scrollbar-thin">
                    {form.instructions?.map((inst, index) => (
                      <Card key={inst.id} className="p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <Input
                              value={inst.title}
                              onChange={(e) => {
                                const newInstructions = [...(form.instructions || [])];
                                newInstructions[index].title = e.target.value;
                                setForm({ ...form, instructions: newInstructions });
                              }}
                              placeholder="Título"
                              className="mb-2"
                            />
                            <Textarea
                              value={inst.text}
                              onChange={(e) => {
                                const newInstructions = [...(form.instructions || [])];
                                newInstructions[index].text = e.target.value;
                                setForm({ ...form, instructions: newInstructions });
                              }}
                              placeholder="Instrução"
                              rows={2}
                            />
                          </div>
                          <input
                            type="checkbox"
                            checked={inst.isActive}
                            onChange={(e) => {
                              const newInstructions = [...(form.instructions || [])];
                              newInstructions[index].isActive = e.target.checked;
                              setForm({ ...form, instructions: newInstructions });
                            }}
                            className="mt-2"
                          />
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
                <Button onClick={() => handleSave('instructions')} className="w-full">Salvar</Button>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

