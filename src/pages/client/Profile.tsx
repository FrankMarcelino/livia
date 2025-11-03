import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { StorageManager } from '../../lib/storage';
import { useApp } from '../../context/AppContext';
import type { Tenant, User } from '../../types';
import { useToast } from '../../components/ui/toast';
import { LogOut } from 'lucide-react';

export const ClientProfile: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useApp();
  const { addToast } = useToast();

  const tenant = StorageManager.getData<Tenant>('tenants').find(t => t.id === currentUser?.tenantId);

  const [personalForm, setPersonalForm] = useState({
    fullName: currentUser?.fullName || '',
    whatsappNumber: currentUser?.whatsappNumber || '',
    avatarUrl: currentUser?.avatarUrl || ''
  });

  const [companyForm, setCompanyForm] = useState({
    name: tenant?.name || '',
    phone: tenant?.phone || '',
    cnpj: tenant?.cnpj || '',
    responsibleTech: tenant?.responsibleTech || { name: '', whatsapp: '', email: '' },
    responsibleFinance: tenant?.responsibleFinance || { name: '', whatsapp: '', email: '' }
  });

  const handleSavePersonal = () => {
    if (currentUser) {
      StorageManager.updateItem<User>('users', currentUser.id, personalForm);
      addToast({ title: 'Informações pessoais atualizadas!' });
    }
  };

  const handleSaveCompany = () => {
    if (tenant) {
      StorageManager.updateItem<Tenant>('tenants', tenant.id, companyForm);
      addToast({ title: 'Informações da empresa atualizadas!' });
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/');
    addToast({ title: 'Você saiu da conta (simulado)' });
  };

  return (
    <div>
      <PageHeader
        title="Meu Perfil"
        description="Gerencie suas informações pessoais e da empresa"
      />

      <div className="p-6 space-y-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Informações Pessoais</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label>Nome</Label>
              <Input
                value={personalForm.fullName}
                onChange={(e) => setPersonalForm({ ...personalForm, fullName: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>E-mail</Label>
              <Input value={currentUser?.email || ''} disabled />
              <p className="text-xs text-muted-foreground">O e-mail não pode ser alterado</p>
            </div>
            <div className="grid gap-2">
              <Label>WhatsApp</Label>
              <Input
                value={personalForm.whatsappNumber}
                onChange={(e) => setPersonalForm({ ...personalForm, whatsappNumber: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>URL do Avatar</Label>
              <Input
                value={personalForm.avatarUrl}
                onChange={(e) => setPersonalForm({ ...personalForm, avatarUrl: e.target.value })}
                placeholder="https://exemplo.com/avatar.jpg"
              />
            </div>
            <Button onClick={handleSavePersonal} className="w-full">
              Salvar Informações Pessoais
            </Button>
          </CardContent>
        </Card>

        {/* Company Information */}
        <Card>
          <CardHeader>
            <CardTitle>Informações da Conta (Empresa)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label>Nome da Empresa</Label>
              <Input
                value={companyForm.name}
                onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>Telefone da Empresa</Label>
              <Input
                value={companyForm.phone}
                onChange={(e) => setCompanyForm({ ...companyForm, phone: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>CNPJ</Label>
              <Input
                value={companyForm.cnpj}
                onChange={(e) => setCompanyForm({ ...companyForm, cnpj: e.target.value })}
              />
            </div>

            <div className="space-y-3 pt-4">
              <h4 className="font-medium">Responsável Técnico</h4>
              <div className="grid gap-2">
                <Label>Nome</Label>
                <Input
                  value={companyForm.responsibleTech.name}
                  onChange={(e) =>
                    setCompanyForm({
                      ...companyForm,
                      responsibleTech: { ...companyForm.responsibleTech, name: e.target.value }
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>WhatsApp</Label>
                <Input
                  value={companyForm.responsibleTech.whatsapp}
                  onChange={(e) =>
                    setCompanyForm({
                      ...companyForm,
                      responsibleTech: { ...companyForm.responsibleTech, whatsapp: e.target.value }
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>E-mail</Label>
                <Input
                  value={companyForm.responsibleTech.email}
                  onChange={(e) =>
                    setCompanyForm({
                      ...companyForm,
                      responsibleTech: { ...companyForm.responsibleTech, email: e.target.value }
                    })
                  }
                />
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <h4 className="font-medium">Responsável Financeiro</h4>
              <div className="grid gap-2">
                <Label>Nome</Label>
                <Input
                  value={companyForm.responsibleFinance.name}
                  onChange={(e) =>
                    setCompanyForm({
                      ...companyForm,
                      responsibleFinance: { ...companyForm.responsibleFinance, name: e.target.value }
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>WhatsApp</Label>
                <Input
                  value={companyForm.responsibleFinance.whatsapp}
                  onChange={(e) =>
                    setCompanyForm({
                      ...companyForm,
                      responsibleFinance: { ...companyForm.responsibleFinance, whatsapp: e.target.value }
                    })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>E-mail</Label>
                <Input
                  value={companyForm.responsibleFinance.email}
                  onChange={(e) =>
                    setCompanyForm({
                      ...companyForm,
                      responsibleFinance: { ...companyForm.responsibleFinance, email: e.target.value }
                    })
                  }
                />
              </div>
            </div>

            <div className="grid gap-2 pt-4">
              <Label>Plano Contratado</Label>
              <Input value={tenant?.plan || ''} disabled />
              <p className="text-xs text-muted-foreground">O plano é gerenciado pelo administrador</p>
            </div>

            <Button onClick={handleSaveCompany} className="w-full">
              Salvar Informações da Empresa
            </Button>
          </CardContent>
        </Card>

        {/* Logout */}
        <Card>
          <CardContent className="pt-6">
            <Button onClick={handleLogout} variant="destructive" className="w-full">
              <LogOut className="h-4 w-4 mr-2" />
              Sair da Conta
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

