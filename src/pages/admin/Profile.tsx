import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';
import { StorageManager } from '../../lib/storage';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/toast';
import { LogOut, RefreshCw } from 'lucide-react';
import { Badge } from '../../components/ui/badge';

export const AdminProfile: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useApp();
  const { addToast } = useToast();

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/');
    addToast({ title: 'Você saiu da conta (simulado)' });
  };

  const handleReloadData = () => {
    StorageManager.reloadSeedData();
    addToast({ title: 'Dados de exemplo recarregados!' });
    window.location.reload();
  };

  return (
    <div>
      <PageHeader
        title="Meu Perfil"
        description="Configurações da conta"
      />

      <div className="p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Informações da Conta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Nome</Label>
              <p className="text-sm mt-1">{currentUser?.fullName}</p>
            </div>
            <div>
              <Label>E-mail</Label>
              <p className="text-sm mt-1">{currentUser?.email}</p>
            </div>
            <div>
              <Label>Preferências de Idioma</Label>
              <p className="text-sm mt-1">pt-BR</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preferências do App</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Persistência Local</Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Dados são salvos no localStorage do navegador
                </p>
              </div>
              <Badge variant="default">Ligado</Badge>
            </div>
            <Button onClick={handleReloadData} variant="outline" className="w-full">
              <RefreshCw className="h-4 w-4 mr-2" />
              Recarregar Dados de Exemplo
            </Button>
          </CardContent>
        </Card>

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

