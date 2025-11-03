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
import { useApp } from '../../context/AppContext';
import type { BaseConhecimento, Synapse, NeuroCore } from '../../types';
import { Plus, Edit, Eye, Trash2 } from 'lucide-react';
import { useToast } from '../../components/ui/toast';

export const ClientKnowledgeBase: React.FC = () => {
  const { currentUser } = useApp();
  const { addToast } = useToast();
  
  const [addBaseOpen, setAddBaseOpen] = useState(false);
  const [editBaseOpen, setEditBaseOpen] = useState(false);
  const [viewBaseOpen, setViewBaseOpen] = useState(false);
  const [selectedBase, setSelectedBase] = useState<BaseConhecimento | null>(null);
  
  const [addSynapseOpen, setAddSynapseOpen] = useState(false);
  const [editSynapseOpen, setEditSynapseOpen] = useState(false);
  const [deleteSynapseOpen, setDeleteSynapseOpen] = useState(false);
  const [selectedSynapse, setSelectedSynapse] = useState<Synapse | null>(null);
  const [confirmText, setConfirmText] = useState('');

  const [baseForm, setBaseForm] = useState<Partial<BaseConhecimento>>({
    name: '',
    description: '',
    isActive: true
  });

  const [synapseForm, setSynapseForm] = useState<Partial<Synapse>>({
    title: '',
    description: '',
    imageUrl: null,
    status: 'RASCUNHO'
  });

  const bases = StorageManager.getData<BaseConhecimento>('basesConhecimento').filter(
    b => b.tenantId === currentUser?.tenantId
  );
  const synapses = StorageManager.getData<Synapse>('synapses');
  const neuroCores = StorageManager.getData<NeuroCore>('neuroCores');

  const tenant = StorageManager.getData<any>('tenants').find(t => t.id === currentUser?.tenantId);

  const handleAddBase = () => {
    const newBase: BaseConhecimento = {
      id: `base-${Date.now()}`,
      tenantId: currentUser?.tenantId || '',
      neurocoreId: tenant?.neurocoreId || '',
      ...baseForm as Omit<BaseConhecimento, 'id' | 'tenantId' | 'neurocoreId'>
    };
    StorageManager.addItem('basesConhecimento', newBase);
    setAddBaseOpen(false);
    setBaseForm({});
    addToast({ title: 'Base de conhecimento criada!' });
  };

  const handleEditBase = () => {
    if (selectedBase) {
      StorageManager.updateItem('basesConhecimento', selectedBase.id, baseForm);
      setEditBaseOpen(false);
      addToast({ title: 'Base atualizada!' });
    }
  };

  const handleAddSynapse = () => {
    if (!selectedBase) return;
    const newSynapse: Synapse = {
      id: `syn-${Date.now()}`,
      baseConhecimentoId: selectedBase.id,
      tenantId: currentUser?.tenantId || '',
      ...synapseForm as Omit<Synapse, 'id' | 'baseConhecimentoId' | 'tenantId'>
    };
    StorageManager.addItem('synapses', newSynapse);
    setAddSynapseOpen(false);
    setSynapseForm({});
    addToast({ title: 'Synapse criada!' });
  };

  const handleEditSynapse = () => {
    if (selectedSynapse) {
      StorageManager.updateItem('synapses', selectedSynapse.id, synapseForm);
      setEditSynapseOpen(false);
      addToast({ title: 'Synapse atualizada!' });
    }
  };

  const handleDeleteSynapse = () => {
    if (selectedSynapse && confirmText === 'confirmo remover synapse') {
      StorageManager.deleteItem('synapses', selectedSynapse.id);
      setDeleteSynapseOpen(false);
      setConfirmText('');
      addToast({ title: 'Synapse removida!' });
    }
  };

  const handlePublishSynapse = (synapseId: string) => {
    StorageManager.updateItem<Synapse>('synapses', synapseId, { status: 'PUBLICANDO' });
    addToast({ title: 'Synapse publicada!' });
  };

  const getBaseSynapses = (baseId: string) => {
    return synapses.filter(s => s.baseConhecimentoId === baseId);
  };

  return (
    <div>
      <PageHeader
        title="Base de Conhecimento"
        description="Gerencie bases de conhecimento e synapses"
        actions={
          <Button onClick={() => { setBaseForm({}); setAddBaseOpen(true); }}>
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Nova Base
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
                  <TableHead>Descrição</TableHead>
                  <TableHead>NeuroCore</TableHead>
                  <TableHead>Synapses</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bases.map((base) => {
                  const neuroCore = neuroCores.find(nc => nc.id === base.neurocoreId);
                  const baseSynapses = getBaseSynapses(base.id);
                  return (
                    <TableRow key={base.id}>
                      <TableCell className="font-medium">{base.name}</TableCell>
                      <TableCell className="max-w-xs truncate">{base.description}</TableCell>
                      <TableCell>{neuroCore?.name || 'N/A'}</TableCell>
                      <TableCell>{baseSynapses.length}</TableCell>
                      <TableCell>
                        <Badge variant={base.isActive ? 'default' : 'secondary'}>
                          {base.isActive ? 'Ativa' : 'Inativa'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelectedBase(base);
                              setViewBaseOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelectedBase(base);
                              setBaseForm(base);
                              setEditBaseOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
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

      {/* Add/Edit Base Modal */}
      <Dialog open={addBaseOpen || editBaseOpen} onOpenChange={() => { setAddBaseOpen(false); setEditBaseOpen(false); }}>
        <DialogContent onClose={() => { setAddBaseOpen(false); setEditBaseOpen(false); }}>
          <DialogHeader>
            <DialogTitle>{addBaseOpen ? 'Adicionar Base' : 'Editar Base'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label>Nome</Label>
              <Input value={baseForm.name || ''} onChange={(e) => setBaseForm({ ...baseForm, name: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Descrição</Label>
              <Textarea value={baseForm.description || ''} onChange={(e) => setBaseForm({ ...baseForm, description: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setAddBaseOpen(false); setEditBaseOpen(false); }}>Cancelar</Button>
            <Button onClick={addBaseOpen ? handleAddBase : handleEditBase}>Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Base Modal with Synapses */}
      <Dialog open={viewBaseOpen} onOpenChange={setViewBaseOpen}>
        <DialogContent className="max-w-4xl" onClose={() => setViewBaseOpen(false)}>
          <DialogHeader>
            <DialogTitle>{selectedBase?.name}</DialogTitle>
          </DialogHeader>
          {selectedBase && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{selectedBase.description}</p>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Synapses</h3>
                <Button
                  size="sm"
                  onClick={() => {
                    setSynapseForm({});
                    setAddSynapseOpen(true);
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Synapse
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Título</TableHead>
                    <TableHead>Descrição</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {getBaseSynapses(selectedBase.id).map(synapse => (
                    <TableRow key={synapse.id}>
                      <TableCell className="font-medium">{synapse.title}</TableCell>
                      <TableCell className="max-w-xs truncate">{synapse.description}</TableCell>
                      <TableCell>
                        <Badge variant={synapse.status === 'PUBLICANDO' ? 'default' : 'secondary'}>
                          {synapse.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelectedSynapse(synapse);
                              setSynapseForm(synapse);
                              setEditSynapseOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          {synapse.status === 'RASCUNHO' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handlePublishSynapse(synapse.id)}
                            >
                              Publicar
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelectedSynapse(synapse);
                              setDeleteSynapseOpen(true);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add/Edit Synapse Modal */}
      <Dialog open={addSynapseOpen || editSynapseOpen} onOpenChange={() => { setAddSynapseOpen(false); setEditSynapseOpen(false); }}>
        <DialogContent onClose={() => { setAddSynapseOpen(false); setEditSynapseOpen(false); }}>
          <DialogHeader>
            <DialogTitle>{addSynapseOpen ? 'Adicionar Synapse' : 'Editar Synapse'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label>Título</Label>
              <Input value={synapseForm.title || ''} onChange={(e) => setSynapseForm({ ...synapseForm, title: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label>Descrição</Label>
              <Textarea
                value={synapseForm.description || ''}
                onChange={(e) => setSynapseForm({ ...synapseForm, description: e.target.value })}
                rows={4}
              />
            </div>
            <div className="grid gap-2">
              <Label>URL da Imagem (opcional)</Label>
              <Input
                value={synapseForm.imageUrl || ''}
                onChange={(e) => setSynapseForm({ ...synapseForm, imageUrl: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setAddSynapseOpen(false); setEditSynapseOpen(false); }}>Cancelar</Button>
            <Button onClick={addSynapseOpen ? handleAddSynapse : handleEditSynapse}>Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Synapse Confirmation */}
      <Dialog open={deleteSynapseOpen} onOpenChange={setDeleteSynapseOpen}>
        <DialogContent onClose={() => setDeleteSynapseOpen(false)}>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm">Digite: <strong>confirmo remover synapse</strong></p>
            <Input value={confirmText} onChange={(e) => setConfirmText(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteSynapseOpen(false)}>Cancelar</Button>
            <Button
              variant="destructive"
              onClick={handleDeleteSynapse}
              disabled={confirmText !== 'confirmo remover synapse'}
            >
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

