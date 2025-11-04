import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../../components/layout/PageHeader";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";
import { StorageManager } from "../../lib/storage";
import { useApp } from "../../context/AppContext";
import type { Synapse } from "../../types";
import { Send, Edit, Trash2 } from "lucide-react";
import { useToast } from "../../components/ui/toast";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  synapses?: Synapse[];
}

export const ClientTraining: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useApp();
  const { addToast } = useToast();

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [editSynapseOpen, setEditSynapseOpen] = useState(false);
  const [selectedSynapse, setSelectedSynapse] = useState<Synapse | null>(null);
  const [synapseForm, setSynapseForm] = useState<Partial<Synapse>>({});
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const synapses = StorageManager.getData<Synapse>("synapses").filter(
    (s) => s.tenantId === currentUser?.tenantId
  );

  const handleSendQuestion = () => {
    if (!question.trim()) return;

    console.log("Total de synapses disponíveis:", synapses.length);
    console.log("Synapses:", synapses);

    // Simulate AI response with related synapses
    // Primeiro tenta buscar synapses relacionadas à pergunta
    let relatedSynapses = synapses
      .filter(
        (s) =>
          s.status === "PUBLICANDO" &&
          (s.title.toLowerCase().includes(question.toLowerCase()) ||
            s.description.toLowerCase().includes(question.toLowerCase()))
      )
      .slice(0, 3);

    console.log("Synapses relacionadas encontradas:", relatedSynapses.length);

    // Se não encontrou nenhuma, retorna as 3 primeiras publicadas
    if (relatedSynapses.length === 0) {
      relatedSynapses = synapses
        .filter((s) => s.status === "PUBLICANDO")
        .slice(0, 3);
      console.log("Usando synapses publicadas gerais:", relatedSynapses.length);
    }

    // Se ainda não tem, usa qualquer synapse (para teste)
    if (relatedSynapses.length === 0) {
      relatedSynapses = synapses.slice(0, 3);
      console.log("Usando quaisquer synapses:", relatedSynapses.length);
    }

    console.log("Synapses finais:", relatedSynapses);

    const userMessage: ChatMessage = { role: "user", content: question };
    const assistantMessage: ChatMessage = {
      role: "assistant",
      content:
        relatedSynapses.length > 0
          ? `Encontrei ${relatedSynapses.length} synapse(s) relacionada(s) à sua pergunta. Esta é uma resposta simulada - em produção, a IA usaria o NeuroCore para gerar uma resposta personalizada baseada nestas synapses.`
          : `Não encontrei synapses relacionadas. Certifique-se de ter synapses com status "PUBLICANDO" na base de conhecimento.`,
      synapses: relatedSynapses,
    };

    setMessages([...messages, userMessage, assistantMessage]);
    setQuestion("");
  };

  const handleEditSynapse = () => {
    if (selectedSynapse) {
      StorageManager.updateItem("synapses", selectedSynapse.id, synapseForm);
      setEditSynapseOpen(false);
      addToast({ title: "Synapse atualizada!" });
    }
  };

  const handleDeleteSynapse = () => {
    if (selectedSynapse && confirmText === "confirmo excluir synapse") {
      StorageManager.deleteItem("synapses", selectedSynapse.id);
      setConfirmDelete(false);
      setEditSynapseOpen(false);
      setConfirmText("");
      addToast({ title: "Synapse excluída!" });
    }
  };

  const handlePublishSynapse = () => {
    if (selectedSynapse) {
      StorageManager.updateItem<Synapse>("synapses", selectedSynapse.id, {
        status: "PUBLICANDO",
      });
      setEditSynapseOpen(false);
      addToast({ title: "Synapse publicada!" });
    }
  };

  const openEditSynapse = (synapse: Synapse) => {
    setSelectedSynapse(synapse);
    setSynapseForm(synapse);
    setEditSynapseOpen(true);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-0px)]">
      <PageHeader
        title="Treinamento do NeuroCore"
        description="Teste e treine seu NeuroCore"
        actions={
          <Button
            variant="outline"
            onClick={() => navigate("/client/base-conhecimento")}
          >
            Gerenciar Base de Conhecimento
          </Button>
        }
      />

      <div className="flex-1 flex flex-col p-6 max-w-4xl mx-auto w-full">
        {/* Chat Display */}
        <Card className="flex-1 flex flex-col mb-4">
          <CardHeader>
            <CardTitle>Conversa de Treinamento</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto scrollbar-thin space-y-4">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                Faça uma pergunta para testar o NeuroCore
              </div>
            ) : (
              messages.map((msg, index) => (
                <div key={index}>
                  <div
                    className={`p-4 rounded-lg ${
                      msg.role === "user"
                        ? "bg-blue-500/10 ml-auto max-w-[80%]"
                        : "bg-purple-500/10 mr-auto max-w-[80%]"
                    }`}
                  >
                    <div className="text-xs text-muted-foreground mb-1">
                      {msg.role === "user" ? "Você" : "NeuroCore"}
                    </div>
                    <p className="text-sm">{msg.content}</p>
                  </div>

                  {/* Synapses Display */}
                  {msg.synapses && msg.synapses.length > 0 && (
                    <div className="mt-3 ml-4 space-y-2">
                      <p className="text-xs text-muted-foreground font-medium">
                        Synapses utilizadas:
                      </p>
                      <div className="grid gap-2">
                        {msg.synapses.map((synapse) => (
                          <Card
                            key={synapse.id}
                            className="p-3 cursor-pointer hover:border-primary transition-colors"
                            onClick={() => openEditSynapse(synapse)}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1">
                                <p className="text-sm font-medium">
                                  {synapse.title}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                  {synapse.description}
                                </p>
                              </div>
                              <Edit className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Question Input */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-2">
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Digite sua pergunta de teste..."
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSendQuestion();
                  }
                }}
                className="flex-1"
              />
              <Button onClick={handleSendQuestion}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Synapse Modal */}
      <Dialog open={editSynapseOpen} onOpenChange={setEditSynapseOpen}>
        <DialogContent onClose={() => setEditSynapseOpen(false)}>
          <DialogHeader>
            <DialogTitle>Editar Synapse</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label>Título</Label>
              <Input
                value={synapseForm.title || ""}
                onChange={(e) =>
                  setSynapseForm({ ...synapseForm, title: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Descrição</Label>
              <Textarea
                value={synapseForm.description || ""}
                onChange={(e) =>
                  setSynapseForm({
                    ...synapseForm,
                    description: e.target.value,
                  })
                }
                rows={4}
              />
            </div>
            <div className="grid gap-2">
              <Label>URL da Imagem (opcional)</Label>
              <Input
                value={synapseForm.imageUrl || ""}
                onChange={(e) =>
                  setSynapseForm({ ...synapseForm, imageUrl: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label>Status</Label>
              <Input value={synapseForm.status || ""} disabled />
            </div>
          </div>
          <DialogFooter className="flex gap-2">
            <Button
              variant="destructive"
              onClick={() => setConfirmDelete(true)}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Excluir
            </Button>
            <Button variant="outline" onClick={handlePublishSynapse}>
              Publicar
            </Button>
            <Button onClick={handleEditSynapse}>Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <DialogContent onClose={() => setConfirmDelete(false)}>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm">
              Digite: <strong>confirmo excluir synapse</strong>
            </p>
            <Input
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmDelete(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteSynapse}
              disabled={confirmText !== "confirmo excluir synapse"}
            >
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
