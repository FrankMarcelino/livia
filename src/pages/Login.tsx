import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageManager } from '../lib/storage';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import type { User } from '../types';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentUser } = useApp();
  const [selectedUser, setSelectedUser] = useState<string>('');

  const users = StorageManager.getData<User>('users');

  const handleLogin = () => {
    if (!selectedUser) return;

    const user = users.find((u) => u.id === selectedUser);
    if (user) {
      setCurrentUser(user);
      if (user.role === 'super_admin') {
        navigate('/admin');
      } else {
        navigate('/client');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">LIVIA</CardTitle>
          <CardDescription>
            Plataforma de Atendimento com IA
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Selecione um usuário para simular login:</label>
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="">Selecione...</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.fullName} - {user.role === 'super_admin' ? 'Super Admin' : 'Cliente'}
                </option>
              ))}
            </select>
          </div>
          <Button
            onClick={handleLogin}
            disabled={!selectedUser}
            className="w-full"
          >
            Entrar
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

