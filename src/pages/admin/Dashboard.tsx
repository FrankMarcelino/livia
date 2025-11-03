import React, { useState, useMemo } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { StorageManager } from '../../lib/storage';
import type { Tenant, Conversation, NeuroCore } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Building, MessageCircle, Pause } from 'lucide-react';

type Period = '7d' | '30d' | 'total';
type ConvSelection = 'ia_now' | 'paused_now' | 'all';

export const AdminDashboard: React.FC = () => {
  const [period, setPeriod] = useState<Period>('7d');
  const [convSelection, setConvSelection] = useState<ConvSelection>('all');

  const tenants = StorageManager.getData<Tenant>('tenants').filter(t => t.isActive);
  const conversations = StorageManager.getData<Conversation>('conversations');
  const neuroCores = StorageManager.getData<NeuroCore>('neuroCores');

  // Filter conversations by period
  const filteredConversations = useMemo(() => {
    const now = new Date();
    const periodMs = period === '7d' ? 7 * 24 * 60 * 60 * 1000 : period === '30d' ? 30 * 24 * 60 * 60 * 1000 : Infinity;
    
    return conversations.filter(conv => {
      const convDate = new Date(conv.lastMessageAt);
      const isInPeriod = now.getTime() - convDate.getTime() <= periodMs;
      
      if (convSelection === 'ia_now') return isInPeriod && conv.iaActive;
      if (convSelection === 'paused_now') return isInPeriod && !conv.iaActive && conv.status === 'Pausada';
      return isInPeriod;
    });
  }, [conversations, period, convSelection]);

  const totalConversationsWithIA = filteredConversations.filter(c => c.iaActive).length;
  const totalConversationsPaused = filteredConversations.filter(c => !c.iaActive && c.status === 'Pausada').length;

  // Conversations by hour
  const conversationsByHour = useMemo(() => {
    const hours = Array.from({ length: 24 }, (_, i) => ({ hour: i, count: 0 }));
    filteredConversations.forEach(conv => {
      const hour = new Date(conv.lastMessageAt).getHours();
      hours[hour].count++;
    });
    return hours.map(h => ({ hour: `${h.hour}h`, count: h.count }));
  }, [filteredConversations]);

  // Word cloud data (mock)
  const wordCloudData = [
    { text: 'apartamento', value: 45 },
    { text: 'preço', value: 38 },
    { text: 'disponível', value: 32 },
    { text: 'visita', value: 28 },
    { text: 'financiamento', value: 25 },
    { text: 'localização', value: 22 },
  ];

  // Company table data
  const companyTableData = tenants.map(tenant => {
    const tenantConvs = filteredConversations.filter(c => c.tenantId === tenant.id);
    const neuroCore = neuroCores.find(nc => nc.id === tenant.neurocoreId);
    const users = StorageManager.getData<any>('users').filter(u => u.tenantId === tenant.id);
    
    return {
      id: tenant.id,
      name: tenant.name,
      neuroCore: neuroCore?.name || 'N/A',
      users: users.length,
      openConvs: tenantConvs.filter(c => c.status === 'Conversando' && c.iaActive).length,
      pausedConvs: tenantConvs.filter(c => c.status === 'Pausada').length,
      closedConvs: tenantConvs.filter(c => c.status === 'Encerrada').length,
    };
  });

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Visão geral do sistema"
        filters={
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Período:</span>
              <Button
                size="sm"
                variant={period === '7d' ? 'default' : 'outline'}
                onClick={() => setPeriod('7d')}
              >
                7 dias
              </Button>
              <Button
                size="sm"
                variant={period === '30d' ? 'default' : 'outline'}
                onClick={() => setPeriod('30d')}
              >
                30 dias
              </Button>
              <Button
                size="sm"
                variant={period === 'total' ? 'default' : 'outline'}
                onClick={() => setPeriod('total')}
              >
                Total
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Conversas:</span>
              <Button
                size="sm"
                variant={convSelection === 'ia_now' ? 'default' : 'outline'}
                onClick={() => setConvSelection('ia_now')}
              >
                Com IA Agora
              </Button>
              <Button
                size="sm"
                variant={convSelection === 'paused_now' ? 'default' : 'outline'}
                onClick={() => setConvSelection('paused_now')}
              >
                Em Pause Agora
              </Button>
              <Button
                size="sm"
                variant={convSelection === 'all' ? 'default' : 'outline'}
                onClick={() => setConvSelection('all')}
              >
                Todas
              </Button>
            </div>
          </div>
        }
      />

      <div className="p-6 space-y-6">
        {/* KPIs */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Empresas Ativas</CardTitle>
              <Building className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tenants.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversas com IA Agora</CardTitle>
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalConversationsWithIA}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversas em Pause Agora</CardTitle>
              <Pause className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalConversationsPaused}</div>
            </CardContent>
          </Card>
        </div>

        {/* Graph */}
        <Card>
          <CardHeader>
            <CardTitle>Quantidade de Conversas por Hora do Dia</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={conversationsByHour}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="hour" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Word Cloud & Companies Table */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Nuvem de Palavras</CardTitle>
              <CardDescription>Palavras mais frequentes nas conversas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3 justify-center items-center p-4">
                {wordCloudData.map(word => (
                  <span
                    key={word.text}
                    className="text-primary font-medium"
                    style={{ fontSize: `${Math.max(12, word.value / 2)}px` }}
                  >
                    {word.text}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Lista de Empresas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[300px] overflow-y-auto scrollbar-thin">
                {companyTableData.map(company => (
                  <div key={company.id} className="flex items-center justify-between p-3 border rounded-md">
                    <div className="flex-1">
                      <p className="font-medium">{company.name}</p>
                      <p className="text-xs text-muted-foreground">{company.neuroCore}</p>
                    </div>
                    <div className="text-xs text-right space-y-1">
                      <div>Usuários: {company.users}</div>
                      <div className="flex gap-2">
                        <span className="text-green-500">Abertas: {company.openConvs}</span>
                        <span className="text-yellow-500">Pausadas: {company.pausedConvs}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

