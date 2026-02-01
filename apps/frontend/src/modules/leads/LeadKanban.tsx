import React, { useState, useCallback } from 'react';
import type { Lead } from './leads.types';

// Hook para drag and drop
const useDragDrop = () => {
  const [draggedItem, setDraggedItem] = useState<Lead | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  return { draggedItem, setDraggedItem, dragOverColumn, setDragOverColumn };
};

interface LeadKanbanProps {
  leads: Lead[];
  onStatusChange: (leadId: string, newStatus: string) => Promise<void>;
  onLeadClick: (lead: Lead) => void;
}

const STATUSES = ['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST'];

const STATUS_LABELS: Record<string, string> = {
  NEW: '🆕 Nuevo',
  CONTACTED: '📞 Contactado',
  QUALIFIED: '✓ Calificado',
  PROPOSAL: '📋 Propuesta',
  NEGOTIATION: '🤝 Negociación',
  WON: '🎉 Ganado',
  LOST: '❌ Perdido',
};

const STATUS_COLORS: Record<string, string> = {
  NEW: 'bg-gray-100',
  CONTACTED: 'bg-blue-100',
  QUALIFIED: 'bg-purple-100',
  PROPOSAL: 'bg-yellow-100',
  NEGOTIATION: 'bg-orange-100',
  WON: 'bg-green-100',
  LOST: 'bg-red-100',
};

const CARD_COLORS: Record<string, string> = {
  NEW: 'border-l-gray-400',
  CONTACTED: 'border-l-blue-400',
  QUALIFIED: 'border-l-purple-400',
  PROPOSAL: 'border-l-yellow-400',
  NEGOTIATION: 'border-l-orange-400',
  WON: 'border-l-green-400',
  LOST: 'border-l-red-400',
};

export const LeadKanban: React.FC<LeadKanbanProps> = ({
  leads,
  onStatusChange,
  onLeadClick,
}) => {
  const [loading, setLoading] = useState<string | null>(null);
  const { draggedItem, setDraggedItem, dragOverColumn, setDragOverColumn } = useDragDrop();

  const handleDragStart = (lead: Lead) => {
    setDraggedItem(lead);
  };

  const handleDragOver = (status: string) => {
    setDragOverColumn(status);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = useCallback(
    async (newStatus: string) => {
      if (!draggedItem || draggedItem.status === newStatus) {
        setDraggedItem(null);
        setDragOverColumn(null);
        return;
      }

      setLoading(draggedItem.id);
      try {
        await onStatusChange(draggedItem.id, newStatus);
      } catch (error) {
        console.error('Error al cambiar estado:', error);
      } finally {
        setLoading(null);
        setDraggedItem(null);
        setDragOverColumn(null);
      }
    },
    [draggedItem, onStatusChange, setDraggedItem, setDragOverColumn]
  );

  const getLeadsByStatus = (status: string): Lead[] => {
    return leads.filter((lead) => lead.status === status);
  };

  const getTotalValue = (status: string): number => {
    return getLeadsByStatus(status).reduce((sum, lead) => {
      return sum + (lead.estimatedValue ? Number(lead.estimatedValue) : 0);
    }, 0);
  };

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'HIGH':
        return 'bg-red-100 text-red-800';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800';
      case 'LOW':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-4 min-w-max">
        {STATUSES.map((status) => {
          const statusLeads = getLeadsByStatus(status);
          const totalValue = getTotalValue(status);
          const isOverColumn = dragOverColumn === status;

          return (
            <div
              key={status}
              className={`flex-shrink-0 w-80 rounded-lg transition-all ${
                STATUS_COLORS[status]
              } ${isOverColumn ? 'ring-2 ring-blue-500 shadow-lg' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                handleDragOver(status);
              }}
              onDragLeave={handleDragLeave}
              onDrop={() => handleDrop(status)}
            >
              {/* Header */}
              <div className="p-4 border-b-2 border-gray-300">
                <h3 className="font-bold text-lg mb-2">{STATUS_LABELS[status]}</h3>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{statusLeads.length} leads</span>
                  <span className="font-semibold">
                    ${totalValue.toLocaleString('es-MX')}
                  </span>
                </div>
              </div>

              {/* Cards */}
              <div className="p-3 space-y-3 min-h-96">
                {statusLeads.length === 0 ? (
                  <div className="flex items-center justify-center h-32 text-gray-400 text-center text-sm">
                    <p>Arrastra leads aquí</p>
                  </div>
                ) : (
                  statusLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={() => handleDragStart(lead)}
                      onClick={() => onLeadClick(lead)}
                      className={`p-3 rounded-lg bg-white border-l-4 cursor-move hover:shadow-md transition-all ${
                        CARD_COLORS[status]
                      } ${loading === lead.id ? 'opacity-50' : ''}`}
                    >
                      {/* Nombre */}
                      <p className="font-semibold text-sm line-clamp-2">
                        {lead.contactName}
                      </p>

                      {/* Email */}
                      {lead.contactEmail && (
                        <p className="text-xs text-gray-500 truncate">
                          {lead.contactEmail}
                        </p>
                      )}

                      {/* Empresa */}
                      {lead.companyName && (
                        <p className="text-xs text-gray-600 font-medium mt-1">
                          {lead.companyName}
                        </p>
                      )}

                      {/* Footer con Valor + Prioridad */}
                      <div className="flex justify-between items-center mt-3 pt-2 border-t">
                        <div>
                          {lead.estimatedValue && (
                            <p className="text-xs font-bold text-green-700">
                              ${Number(lead.estimatedValue).toLocaleString('es-MX')}
                            </p>
                          )}
                        </div>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full ${getPriorityColor(
                            lead.priority
                          )}`}
                        >
                          {lead.priority === 'HIGH'
                            ? 'Alta'
                            : lead.priority === 'MEDIUM'
                              ? 'Media'
                              : 'Baja'}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
