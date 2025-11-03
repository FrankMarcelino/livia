import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select } from '../../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { StorageManager } from '../../lib/storage';
import type { Tenant, User, NeuroCore, FeatureModule } from '../../types';
import { Plus, Edit, Power, Users, Eye, Trash2, X } from 'lucide-react';
import { useToast } from '../../components/ui/toast';

type FilterStatus = 'all' | 'active' | 'inactive';

export const AdminCompanies: React.FC = () => {
  const { addToast } = useToast();
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('active');
  const [addCompanyOpen, setAddCompanyOpen] = useState(false);
  const [editCompanyOpen, setEditCompanyOpen] = useState(false);
  const [viewCompanyOpen, setViewCompanyOpen] = useState(false);
  const [manageUsersOpen, setManageUsersOpen] = useState(false);
  const [inactivateOpen, setInactivateOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Tenant | null>(null);
  const [confirmText, setConfirmText] = useState('');
  
  // User management modal states
  const [userSheetOpen, setUserSheetOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userAction, setUserAction] = useState<'view' | 'edit' | 'add'>('view');
  const [deleteUserOpen, setDeleteUserOpen] = useState(false);

  const [companyForm, setCompanyForm] = useState<Partial<Tenant>>({
    name: '',
    neurocoreId: '',
    isActive: true,
    cnpj: '',
    phone: '',
    responsibleTech: { name: '', whatsapp: '', email: '' },
    responsibleFinance: { name: '', whatsapp: '', email: '' },
    plan: 'Plano Básico'
  });

  const [userForm, setUserForm] = useState<Partial<User>>({
    fullName: '',
    email: '',
    whatsappNumber: '',
    isActive: true,
    modules: [],
    role: 'usuario_cliente'
  });

  const tenants = StorageManager.getData<Tenant>('tenants');
  const neuroCores = StorageManager.getData<NeuroCore>('neuroCores').filter(nc => nc.isActive);
  const featureModules = StorageManager.getData<FeatureModule>('featureModules');

  const filteredTenants = tenants.filter(t => {
    if (filterStatus === 'active') return t.isActive;
    if (filterStatus === 'inactive') return !t.isActive;
    return true;
  });

  const getTenantUsers = (tenantId: string) => {
    return StorageManager.getData<User>('users').filter(u => u.tenantId === tenantId);
  };

  const handleAddCompany = () => {
    const newCompany: Tenant = {
      id: `tenant-${Date.now()}`,
      ...companyForm as Omit<Tenant, 'id'>
    };
    StorageManager.addItem('tenants', newCompany);
    setAddCompanyOpen(false);
    setCompanyForm({});
    addToast({ title: 'Empresa adicionada com sucesso!' });
  };

  const handleEditCompany = () => {
    if (selectedCompany) {
      StorageManager.updateItem('tenants', selectedCompany.id, companyForm);
      setEditCompanyOpen(false);
      addToast({ title: 'Empresa atualizada com sucesso!' });
    }
  };

  const handleInactivateCompany = () => {
    if (selectedCompany && confirmText === 'confirmo inativar empresa') {
      StorageManager.updateItem<Tenant>('tenants', selectedCompany.id, { isActive: false });
      setInactivateOpen(false);
      setConfirmText('');
      addToast({ title: 'Empresa inativada com sucesso!' });
    }
  };

  const handleAddUser = () => {
    if (!selectedCompany) return;
    const newUser: User = {
      id: `user-${Date.now()}`,
      tenantId: selectedCompany.id,
      avatarUrl: '',
      lastSignInAt: null,
      ...userForm as Omit<User, 'id' | 'tenantId' | 'avatarUrl' | 'lastSignInAt'>
    };
    StorageManager.addItem('users', newUser);
    setUserSheetOpen(false);
    setUserForm({});
    addToast({ title: 'Usuário adicionado com sucesso!' });
  };

  const handleEditUser = () => {
    if (!selectedUser) return;
    StorageManager.updateItem('users', selectedUser.id, userForm);
    setUserSheetOpen(false);
    addToast({ title: 'Usuário atualizado com sucesso!' });
  };

  const handleDeleteUser = () => {
    if (!selectedUser) return;
    StorageManager.deleteItem('users', selectedUser.id);
    setDeleteUserOpen(false);
    setSelectedUser(null);
    addToast({ title: 'Usuário excluído com sucesso!' });
  };

  const openUserSheet = (action: 'view' | 'edit' | 'add', user?: User) => {
    setUserAction(action);
    if (user) {
      setSelectedUser(user);
      setUserForm(user);
    } else {
      setSelectedUser(null);
      setUserForm({
        fullName: '',
        email: '',
        whatsappNumber: '',
        isActive: true,
        modules: [],
        role: 'usuario_cliente'
      });
    }
    setUserSheetOpen(true);
  };

  return (
    <div>
      <PageHeader
        title="Gerenciar Empresas"
        description="Adicione, edite e gerencie empresas do sistema"
        actions={
          <Button onClick={() => { setCompanyForm({}); setAddCompanyOpen(true); }}>
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Nova Empresa
          </Button>
        }
        filters={
          <Select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}>
            <option value="all">Todas as empresas</option>
            <option value="active">Apenas empresas ativas</option>
            <option value="inactive">Apenas empresas inativas</option>
          </Select>
        }
      />

      <div className="p-6">
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome da Empresa</TableHead>
                  <TableHead>NeuroCore</TableHead>
                  <TableHead>Usuários</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTenants.map((tenant) => {
                  const neuroCore = neuroCores.find(nc => nc.id === tenant.neurocoreId);
                  const users = getTenantUsers(tenant.id);
                  return (
                    <TableRow key={tenant.id}>
                      <TableCell className="font-medium">{tenant.name}</TableCell>
                      <TableCell>{neuroCore?.name || 'N/A'}</TableCell>
                      <TableCell>{users.length}</TableCell>
                      <TableCell>
                        <Badge variant={tenant.isActive ? 'default' : 'secondary'}>
                          {tenant.isActive ? 'Ativa' : 'Inativa'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelectedCompany(tenant);
                              setViewCompanyOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelectedCompany(tenant);
                              setCompanyForm(tenant);
                              setEditCompanyOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setSelectedCompany(tenant);
                              setManageUsersOpen(true);
                            }}
                          >
                            <Users className="h-4 w-4" />
                          </Button>
                          {tenant.isActive && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setSelectedCompany(tenant);
                                setInactivateOpen(true);
                              }}
                            >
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

      {/* Add/Edit Company Modal */}
      <Dialog open={addCompanyOpen || editCompanyOpen} onOpenChange={() => {
        setAddCompanyOpen(false);
        setEditCompanyOpen(false);
      }}>
        <DialogContent className="max-w-2xl" onClose={() => { setAddCompanyOpen(false); setEditCompanyOpen(false); }}>
          <DialogHeader>
            <DialogTitle>{addCompanyOpen ? 'Adicionar Nova Empresa' : 'Editar Empresa'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Nome da Empresa</Label>
              <Input
                value={companyForm.name || ''}
                onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>NeuroCore</Label>
              <Select
                value={companyForm.neurocoreId || ''}
                onChange={(e) => setCompanyForm({ ...companyForm, neurocoreId: e.target.value })}
              >
                <option value="">Selecione...</option>
                {neuroCores.map(nc => (
                  <option key={nc.id} value={nc.id}>{nc.name}</option>
                ))}
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>CNPJ</Label>
              <Input
                value={companyForm.cnpj || ''}
                onChange={(e) => setCompanyForm({ ...companyForm, cnpj: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>Telefone</Label>
              <Input
                value={companyForm.phone || ''}
                onChange={(e) => setCompanyForm({ ...companyForm, phone: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>Plano</Label>
              <Input
                value={companyForm.plan || ''}
                onChange={(e) => setCompanyForm({ ...companyForm, plan: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setAddCompanyOpen(false); setEditCompanyOpen(false); }}>
              Cancelar
            </Button>
            <Button onClick={addCompanyOpen ? handleAddCompany : handleEditCompany}>
              Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Company Modal */}
      <Dialog open={viewCompanyOpen} onOpenChange={setViewCompanyOpen}>
        <DialogContent onClose={() => setViewCompanyOpen(false)}>
          <DialogHeader>
            <DialogTitle>Detalhes da Empresa</DialogTitle>
          </DialogHeader>
          {selectedCompany && (
            <div className="space-y-4">
              <div>
                <Label>Nome</Label>
                <p className="text-sm mt-1">{selectedCompany.name}</p>
              </div>
              <div>
                <Label>CNPJ</Label>
                <p className="text-sm mt-1">{selectedCompany.cnpj}</p>
              </div>
              <div>
                <Label>Plano</Label>
                <p className="text-sm mt-1">{selectedCompany.plan}</p>
              </div>
              <div>
                <Label>Status</Label>
                <Badge className="mt-1" variant={selectedCompany.isActive ? 'default' : 'secondary'}>
                  {selectedCompany.isActive ? 'Ativa' : 'Inativa'}
                </Badge>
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
            <p className="text-sm">Para inativar a empresa "{selectedCompany?.name}", digite:</p>
            <p className="text-sm font-bold">confirmo inativar empresa</p>
            <Input
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="Digite aqui..."
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setInactivateOpen(false); setConfirmText(''); }}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleInactivateCompany}
              disabled={confirmText !== 'confirmo inativar empresa'}
            >
              Inativar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Manage Users Modal */}
      <Dialog open={manageUsersOpen} onOpenChange={setManageUsersOpen}>
        <DialogContent className="max-w-4xl" onClose={() => setManageUsersOpen(false)}>
          <DialogHeader>
            <DialogTitle>Gerenciar Usuários - {selectedCompany?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Button onClick={() => openUserSheet('add')}>
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Novo Usuário
            </Button>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>E-mail</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedCompany && getTenantUsers(selectedCompany.id).map(user => (
                  <TableRow key={user.id}>
                    <TableCell>{user.fullName}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={user.isActive ? 'default' : 'secondary'}>
                        {user.isActive ? 'Ativo' : 'Inativo'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="ghost" onClick={() => openUserSheet('view', user)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => openUserSheet('edit', user)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => { setSelectedUser(user); setDeleteUserOpen(true); }}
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
        </DialogContent>
      </Dialog>

      {/* User Sheet (as a modal-like panel) */}
      {userSheetOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-end">
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setUserSheetOpen(false)} />
          <div className="relative bg-background border-l h-full w-full max-w-md p-6 overflow-y-auto scrollbar-thin space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {userAction === 'add' ? 'Adicionar Usuário' : userAction === 'edit' ? 'Editar Usuário' : 'Detalhes do Usuário'}
              </h3>
              <Button size="sm" variant="ghost" onClick={() => setUserSheetOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="grid gap-2">
                <Label>Nome Completo</Label>
                {userAction === 'view' ? (
                  <p className="text-sm">{userForm.fullName}</p>
                ) : (
                  <Input
                    value={userForm.fullName || ''}
                    onChange={(e) => setUserForm({ ...userForm, fullName: e.target.value })}
                  />
                )}
              </div>
              <div className="grid gap-2">
                <Label>E-mail</Label>
                {userAction === 'view' ? (
                  <p className="text-sm">{userForm.email}</p>
                ) : (
                  <Input
                    type="email"
                    value={userForm.email || ''}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  />
                )}
              </div>
              <div className="grid gap-2">
                <Label>WhatsApp</Label>
                {userAction === 'view' ? (
                  <p className="text-sm">{userForm.whatsappNumber}</p>
                ) : (
                  <Input
                    value={userForm.whatsappNumber || ''}
                    onChange={(e) => setUserForm({ ...userForm, whatsappNumber: e.target.value })}
                  />
                )}
              </div>

              {userAction !== 'view' && (
                <>
                  <div className="grid gap-2">
                    <Label>Status</Label>
                    <Select
                      value={userForm.isActive ? 'active' : 'inactive'}
                      onChange={(e) => setUserForm({ ...userForm, isActive: e.target.value === 'active' })}
                    >
                      <option value="active">Ativo</option>
                      <option value="inactive">Inativo</option>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Módulos de Acesso</Label>
                    <div className="space-y-2">
                      {featureModules.map(module => (
                        <Card key={module.id} className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="text-sm font-medium">{module.name}</h4>
                              <p className="text-xs text-muted-foreground mt-1">{module.description}</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={userForm.modules?.includes(module.key) || false}
                              onChange={(e) => {
                                const modules = userForm.modules || [];
                                if (e.target.checked) {
                                  setUserForm({ ...userForm, modules: [...modules, module.key] });
                                } else {
                                  setUserForm({ ...userForm, modules: modules.filter(m => m !== module.key) });
                                }
                              }}
                              className="mt-1"
                            />
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {userAction !== 'view' && (
                <Button onClick={userAction === 'add' ? handleAddUser : handleEditUser} className="w-full">
                  Salvar Alterações
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete User Confirmation */}
      <Dialog open={deleteUserOpen} onOpenChange={setDeleteUserOpen}>
        <DialogContent onClose={() => setDeleteUserOpen(false)}>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
          </DialogHeader>
          <p className="text-sm">Deseja realmente excluir o usuário "{selectedUser?.fullName}"?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteUserOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDeleteUser}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

