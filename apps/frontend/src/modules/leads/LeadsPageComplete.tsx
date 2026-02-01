import React, { useEffect, useState } from 'react';
import { useLeadsList } from './useLeadsList';
import { LeadKanban } from './LeadKanban';
import { LeadMetricsCard } from './LeadMetricsCard';
import { LeadPipelineChart } from './LeadPipelineChart';
import LeadFormModal from './LeadFormModal';
import { leadsApi } from './leads.api';
import type { Lead, LeadMetrics } from './leads.types';

export const LeadsPage: React.FC = () => {
  const { items: leads, loading, error, refetch } = useLeadsList();
  const [metrics, setMetrics] = useState<LeadMetrics | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');

  // Cargar métricas
  useEffect(() => {
    const loadMetrics = async () => {
      try {
        const response = await leadsApi.getMetrics();
        setMetrics(response.data || response);
      } catch (error) {
        console.error('Error al cargar métricas:', error);
      }
    };

    loadMetrics();
    const interval = setInterval(loadMetrics, 30000); // Refrescar cada 30s

    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    try {
      await leadsApi.updateLeadStatus(leadId, {
        status: newStatus as any,
      });
      refetch();
    } catch (error) {
      console.error('Error al cambiar estado:', error);
    }
  };

  const handleLeadCreated = () => {
    setShowForm(false);
    setSelectedLead(null);
    refetch();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando leads...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-800 font-medium">Error al cargar leads</p>
        <p className="text-red-600 text-sm mt-2">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pipeline de Leads</h1>
          <p className="text-gray-600 mt-1">Gestiona y convierte leads a clientes</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Nuevo Lead
        </button>
      </div>

      {/* Metrics */}
      {metrics && <LeadMetricsCard metrics={metrics} />}

      {/* View Mode Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setViewMode('kanban')}
          className={`px-4 py-2 rounded-lg transition ${
            viewMode === 'kanban'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          📋 Kanban
        </button>
        <button
          onClick={() => setViewMode('list')}
          className={`px-4 py-2 rounded-lg transition ${
            viewMode === 'list'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          📊 Lista
        </button>
      </div>

      {/* Pipeline Chart */}
      {metrics?.pipeline && (
        <div className="mb-6">
          <LeadPipelineChart pipeline={metrics.pipeline} />
        </div>
      )}

      {/* Main Content */}
      {viewMode === 'kanban' ? (
        <LeadKanban
          leads={leads}
          onStatusChange={handleStatusChange}
          onLeadClick={setSelectedLead}
        />
      ) : (
        <LeadsList leads={leads} onLeadClick={setSelectedLead} />
      )}

      {/* Form Modal */}
      {showForm && (
        <LeadFormModal
          isOpen={showForm}
          lead={selectedLead}
          onClose={() => {
            setShowForm(false);
            setSelectedLead(null);
          }}
          onSuccess={handleLeadCreated}
        />
      )}
    </div>
  );
};

// Componente para la vista de lista
const LeadsList: React.FC<{ leads: Lead[]; onLeadClick: (lead: Lead) => void }> = ({
  leads,
  onLeadClick,
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Nombre</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Empresa</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Estado</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Valor</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Prioridad</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {leads.map((lead) => (
            <tr
              key={lead.id}
              className="hover:bg-gray-50 cursor-pointer transition"
              onClick={() => onLeadClick(lead)}
            >
              <td className="px-6 py-4 text-sm font-medium text-gray-900">{lead.contactName}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{lead.contactEmail}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{lead.companyName || '-'}</td>
              <td className="px-6 py-4 text-sm">
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {lead.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm font-medium text-green-600">
                {lead.estimatedValue
                  ? `$${Number(lead.estimatedValue).toLocaleString('es-MX')}`
                  : '-'}
              </td>
              <td className="px-6 py-4 text-sm">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    lead.priority === 'HIGH'
                      ? 'bg-red-100 text-red-800'
                      : lead.priority === 'MEDIUM'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                  }`}
                >
                  {lead.priority === 'HIGH' ? 'Alta' : lead.priority === 'MEDIUM' ? 'Media' : 'Baja'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
