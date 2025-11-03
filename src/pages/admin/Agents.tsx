import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { StorageManager } from '../../lib/storage';
import type { Agent, NeuroCore } from '../../types';
import { Plus, Edit, Eye } from 'lucide-react';
import { useToast } from '../../components/ui/toast';

export const AdminAgents: React.FC = () => {
  const { addToast } = useToast();
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [selected, setSelected] = useState<Agent | null>(null);
  const [form, setForm] = useState<Partial<Agent>>({
    name: '',
    type: 'Reativo',
    function: 'Atendimento',
    persona: '',
    isActive: true,
    associatedNeuroCores: []
  });

  const agents = StorageManager.getData<Agent>('agents');
  const neuroCores = StorageManager.getData<NeuroCore>('neuroCores');

  const handleAdd = () => {
    const newAgent: Agent = {
      ...form,
      id: `agent-${Date.now()}`,
      name: form.name || '',
      type: form.type || 'Reativo',
      function: form.function || 'Atendimento',
      persona: form.persona || '',
      gender: form.gender || null,
      personalityTone: form.personalityTone || '',
      communicationMedium: form.communicationMedium || '',
      objective: form.objective || '',
      instructions: form.instructions || [],
      limitations: form.limitations || [],
      conversationRoteiro: form.conversationRoteiro || [],
      otherInstructions: form.otherInstructions || '',
      isIntentAgent: form.isIntentAgent || false,
      associatedNeuroCores: form.associatedNeuroCores || [],
      isActive: form.isActive !== undefined ? form.isActive : true
    };
    StorageManager.addItem('agents', newAgent);
    setAddOpen(false);
    setForm({});
    addToast({ title: 'Agente adicionado com sucesso!' });
  };

  const handleEdit = () => {
    if (selected) {
      StorageManager.updateItem('agents', selected.id, form);
      setEditOpen(false);
      addToast({ title: 'Agente atualizado com sucesso!' });
    }
  };

  const toggleNeuroCore = (coreId: string) => {
    const current = form.associatedNeuroCores || [];
    if (current.includes(coreId)) {
      setForm({ ...form, associatedNeuroCores: current.filter(id => id !== coreId) });
    } else {
      setForm({ ...form, associatedNeuroCores: [...current, coreId] });
    }
  };

  return (
    <div>
      <PageHeader
        title="Gerenciar Agentes IA"
        description="Adicione e gerencie agentes de IA"
        actions={
          <Button onClick={() => { setForm({}); setAddOpen(true); }}>
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Novo Agente
          </Button>
        }
      />

      <div className="p-6">
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Função</TableHead>
                  <TableHead>NeuroCores</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agents.map((agent) => (
                  <TableRow key={agent.id}>
                    <TableCell className="font-medium">{agent.name}</TableCell>
                    <TableCell>{agent.type}</TableCell>
                    <TableCell>{agent.function}</TableCell>
                    <TableCell>{agent.associatedNeuroCores.length}</TableCell>
                    <TableCell>
                      <Badge variant={agent.isActive ? 'default' : 'secondary'}>
                        {agent.isActive ? 'Ativo' : 'Inativo'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="ghost" onClick={() => { setSelected(agent); setViewOpen(true); }}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setSelected(agent);
                            setForm(agent);
                            setEditOpen(true);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={addOpen || editOpen} onOpenChange={() => { setAddOpen(false); setEditOpen(false); }}>
        <DialogContent className="max-w-5xl" onClose={() => { setAddOpen(false); setEditOpen(false); }}>
          <DialogHeader>
            <DialogTitle>{addOpen ? 'Adicionar Agente' : 'Editar Agente'}</DialogTitle>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-6 max-h-[70vh] overflow-y-auto scrollbar-thin">
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label>Nome</Label>
                <Input value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <Label>Tipo</Label>
                <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as any })}>
                  <option value="Reativo">Reativo</option>
                  <option value="Ativo">Ativo</option>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Função</Label>
                <Select value={form.function} onChange={(e) => setForm({ ...form, function: e.target.value as any })}>
                  <option value="Atendimento">Atendimento</option>
                  <option value="Vendas">Vendas</option>
                  <option value="Pós-Venda">Pós-Venda</option>
                  <option value="Pesquisa">Pesquisa</option>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Descrição/Persona</Label>
                <Textarea value={form.persona || ''} onChange={(e) => setForm({ ...form, persona: e.target.value })} rows={4} />
              </div>
            </div>

            <div className="space-y-4">
              <Label>Selecionar NeuroCores</Label>
              <div className="space-y-2 max-h-[400px] overflow-y-auto scrollbar-thin">
                {neuroCores.filter(nc => nc.isActive).map(core => (
                  <Card key={core.id} className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{core.name}</p>
                        <p className="text-xs text-muted-foreground">{core.niche}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={form.associatedNeuroCores?.includes(core.id) || false}
                        onChange={() => toggleNeuroCore(core.id)}
                      />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setAddOpen(false); setEditOpen(false); }}>Cancelar</Button>
            <Button onClick={addOpen ? handleAdd : handleEdit}>Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Modal */}
      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent onClose={() => setViewOpen(false)}>
          <DialogHeader>
            <DialogTitle>Detalhes do Agente</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-3">
              <div>
                <Label>Nome</Label>
                <p className="text-sm mt-1">{selected.name}</p>
              </div>
              <div>
                <Label>Tipo</Label>
                <p className="text-sm mt-1">{selected.type}</p>
              </div>
              <div>
                <Label>Função</Label>
                <p className="text-sm mt-1">{selected.function}</p>
              </div>
              <div>
                <Label>Persona</Label>
                <p className="text-sm mt-1">{selected.persona}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

