import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { StorageManager } from '../../lib/storage';
import type { NeuroCore, Agent, Tenant } from '../../types';
import { Plus, Edit, Eye, Power } from 'lucide-react';
import { useToast } from '../../components/ui/toast';

export const AdminNeuroCores: React.FC = () => {
  const { addToast } = useToast();
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [inactivateOpen, setInactivateOpen] = useState(false);
  const [selected, setSelected] = useState<NeuroCore | null>(null);
  const [confirmText, setConfirmText] = useState('');
  const [form, setForm] = useState<Partial<NeuroCore>>({
    name: '',
    description: '',
    niche: '',
    apiUrl: '',
    apiSecret: '',
    isActive: true,
    associatedAgents: []
  });
  const [searchAgent, setSearchAgent] = useState('');

  const neuroCores = StorageManager.getData<NeuroCore>('neuroCores');
  const agents = StorageManager.getData<Agent>('agents');
  const tenants = StorageManager.getData<Tenant>('tenants');

  const handleAdd = () => {
    const newCore: NeuroCore = {
      id: `nc-${Date.now()}`,
      ...form as Omit<NeuroCore, 'id'>
    };
    StorageManager.addItem('neuroCores', newCore);
    setAddOpen(false);
    setForm({});
    addToast({ title: 'NeuroCore adicionado com sucesso!' });
  };

  const handleEdit = () => {
    if (selected) {
      StorageManager.updateItem('neuroCores', selected.id, form);
      setEditOpen(false);
      addToast({ title: 'NeuroCore atualizado com sucesso!' });
    }
  };

  const handleInactivate = () => {
    if (selected && confirmText === 'confirmo inativar neurocore') {
      StorageManager.updateItem<NeuroCore>('neuroCores', selected.id, { isActive: false });
      setInactivateOpen(false);
      setConfirmText('');
      addToast({ title: 'NeuroCore inativado com sucesso!' });
    }
  };

  const toggleAgent = (agentId: string) => {
    const current = form.associatedAgents || [];
    if (current.includes(agentId)) {
      setForm({ ...form, associatedAgents: current.filter(id => id !== agentId) });
    } else {
      setForm({ ...form, associatedAgents: [...current, agentId] });
    }
  };

  const filteredAgents = agents.filter(a =>
    searchAgent ? a.name.toLowerCase().includes(searchAgent.toLowerCase()) : true
  );

  return (
    <div>
      <PageHeader
        title="Gerenciar NeuroCores"
        description="Adicione e gerencie NeuroCores do sistema"
        actions={
          <Button onClick={() => { setForm({}); setAddOpen(true); }}>
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Novo NeuroCore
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
                  <TableHead>Nicho</TableHead>
                  <TableHead>Empresas</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {neuroCores.map((core) => {
                  const companiesCount = tenants.filter(t => t.neurocoreId === core.id).length;
                  return (
                    <TableRow key={core.id}>
                      <TableCell className="font-medium">{core.name}</TableCell>
                      <TableCell>{core.niche}</TableCell>
                      <TableCell>{companiesCount}</TableCell>
                      <TableCell>
                        <Badge variant={core.isActive ? 'default' : 'secondary'}>
                          {core.isActive ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="ghost" onClick={() => { setSelected(core); setViewOpen(true); }}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelected(core);
                              setForm(core);
                              setEditOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          {core.isActive && (
                            <Button size="sm" variant="ghost" onClick={() => { setSelected(core); setInactivateOpen(true); }}>
                              <Power className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={addOpen || editOpen} onOpenChange={() => { setAddOpen(false); setEditOpen(false); }}>
        <DialogContent className="max-w-3xl" onClose={() => { setAddOpen(false); setEditOpen(false); }}>
          <DialogHeader>
            <DialogTitle>{addOpen ? 'Adicionar NeuroCore' : 'Editar NeuroCore'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-[70vh] overflow-y-auto scrollbar-thin">
            <div className="grid gap-2">
              <Label>Nome</Label>
              <Input value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Descrição</Label>
              <Textarea value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Nicho</Label>
              <Input value={form.niche || ''} onChange={(e) => setForm({ ...form, niche: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>URL da API</Label>
              <Input value={form.apiUrl || ''} onChange={(e) => setForm({ ...form, apiUrl: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Senha da API</Label>
              <Input type="password" value={form.apiSecret || ''} onChange={(e) => setForm({ ...form, apiSecret: e.target.value })} />
            </div>

            <div className="space-y-2">
              <Label>Agentes Associados</Label>
              <Input
                placeholder="Buscar agentes..."
                value={searchAgent}
                onChange={(e) => setSearchAgent(e.target.value)}
              />
              <div className="grid gap-2 max-h-[200px] overflow-y-auto scrollbar-thin">
                {filteredAgents.map(agent => (
                  <Card key={agent.id} className="p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm">{agent.name}</p>
                        <p className="text-xs text-muted-foreground">{agent.type} - {agent.function}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={form.associatedAgents?.includes(agent.id) || false}
                        onChange={() => toggleAgent(agent.id)}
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
            <DialogTitle>Detalhes do NeuroCore</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-3">
              <div>
                <Label>Nome</Label>
                <p className="text-sm mt-1">{selected.name}</p>
              </div>
              <div>
                <Label>Descrição</Label>
                <p className="text-sm mt-1">{selected.description}</p>
              </div>
              <div>
                <Label>Nicho</Label>
                <p className="text-sm mt-1">{selected.niche}</p>
              </div>
              <div>
                <Label>Agentes Associados</Label>
                <p className="text-sm mt-1">{selected.associatedAgents.length} agente(s)</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Inactivate Confirmation */}
      <Dialog open={inactivateOpen} onOpenChange={setInactivateOpen}>
        <DialogContent onClose={() => setInactivateOpen(false)}>
          <DialogHeader>
            <DialogTitle>Confirmar Inativação</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm">Digite: <strong>confirmo inativar neurocore</strong></p>
            <Input value={confirmText} onChange={(e) => setConfirmText(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInactivateOpen(false)}>Cancelar</Button>
            <Button
              variant="destructive"
              onClick={handleInactivate}
              disabled={confirmText !== 'confirmo inativar neurocore'}
            >
              Inativar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

