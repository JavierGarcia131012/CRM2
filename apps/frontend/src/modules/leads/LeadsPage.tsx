import { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Phone,
  Mail,
  Zap,
  Kanban,
  BarChart3,
  Download,
  Filter,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import api from '@/shared/api/axios';
import toast from 'react-hot-toast';
import LeadFormModal from './LeadFormModal';
import { Lead } from './leads.types';
import { useLeadsList } from './useLeadsList';
import {
  Button,
  Card,
  Badge,
  Loader,
  EmptyState,
  Alert,
} from '@/shared/components/UIComponents';
import { Table, TableColumn } from '@/shared/components/Table';
import { KPIWidget, BarChart, ReportSection } from '@/shared/components/Charts';

type ViewType = 'table' | 'kanban' | 'reports';

export default function LeadsPage() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [filterPriority, setFilterPriority] = useState<string>('');
  const [viewType, setViewType] = useState<ViewType>('table');
  const { items: leads, loading, refetch } = useLeadsList();

  const handleEdit = (lead: Lead) => {
    setEditingLead(lead);
    setShowModal(true);
  };

  const handleDelete = async (id: string | undefined) => {
    if (!id || !confirm('¿Estás seguro de eliminar este lead?')) return;
    try {
      await api.delete(`/leads/${id}`);
      toast.success('Lead eliminado');
      refetch();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingLead(null);
  };

  const handleSaveLead = async () => {
    await refetch();
    handleCloseModal();
    toast.success(editingLead ? 'Lead actualizado' : 'Lead creado');
  };

  // Estadísticas
  const stats = useMemo(() => {
    return {
      new: leads.filter((l) => l.status === 'NEW').length,
      contacted: leads.filter((l) => l.status === 'CONTACTED').length,
      qualified: leads.filter((l) => l.status === 'QUALIFIED').length,
      proposal: leads.filter((l) => l.status === 'PROPOSAL').length,
      won: leads.filter((l) => l.status === 'WON').length,
      lost: leads.filter((l) => l.status === 'LOST').length,
      high: leads.filter((l) => l.priority === 'HIGH').length,
      medium: leads.filter((l) => l.priority === 'MEDIUM').length,
      low: leads.filter((l) => l.priority === 'LOW').length,
    };
  }, [leads]);

  // Filtrado
  const filteredLeads = useMemo(() => {
    return leads.filter(
      (l) =>
        (l.contactName?.toLowerCase().includes(search.toLowerCase()) ||
          l.contactEmail?.toLowerCase().includes(search.toLowerCase()) ||
          l.contactPhone?.includes(search)) &&
        (!filterStatus || l.status === filterStatus) &&
        (!filterPriority || l.priority === filterPriority)
    );
  }, [leads, search, filterStatus, filterPriority]);

  const statusLabels: Record<string, string> = {
    NEW: 'Nuevo',
    CONTACTED: 'Contactado',
    QUALIFIED: 'Calificado',
    PROPOSAL: 'Propuesta',
    NEGOTIATION: 'Negociación',
    WON: 'Ganado',
    LOST: 'Perdido',
  };

  const statusColors: Record<string, 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'gray'> = {
    NEW: 'info',
    CONTACTED: 'primary',
    QUALIFIED: 'warning',
    PROPOSAL: 'primary',
    NEGOTIATION: 'warning',
    WON: 'success',
    LOST: 'danger',
  };

  const priorityLabels: Record<string, string> = {
    LOW: 'Baja',
    MEDIUM: 'Media',
    HIGH: 'Alta',
  };

  const priorityColors: Record<string, 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'gray'> = {
    LOW: 'gray',
    MEDIUM: 'warning',
    HIGH: 'danger',
  };

  const leadsColumns: TableColumn<Lead>[] = [
    {
      key: 'contactName',
      label: 'Contacto',
      sortable: true,
      width: '20%',
    },
    {
      key: 'contactEmail',
      label: 'Email',
      sortable: true,
      width: '20%',
      render: (value) => (
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-gray-400" />
          <a href={`mailto:${value}`} className="text-blue-600 hover:underline">
            {value}
          </a>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Estado',
      sortable: true,
      align: 'center',
      render: (value: string) => (
        <Badge variant={statusColors[value] || 'gray'}>{statusLabels[value] || value}</Badge>
      ),
    },
    {
      key: 'priority',
      label: 'Prioridad',
      sortable: true,
      align: 'center',
      render: (value: string) => (
        <Badge variant={priorityColors[value] || 'gray'}>{priorityLabels[value] || value}</Badge>
      ),
    },
    {
      key: 'estimatedValue',
      label: 'Valor Estimado',
      sortable: true,
      align: 'right',
      render: (value) => (
        <span className="font-semibold text-gray-900">
          {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(value || 0)}
        </span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Leads</h1>
          <p className="text-gray-600 mt-1">Administra y realiza seguimiento de tus oportunidades de venta</p>
        </div>
        <Button variant="primary" icon={<Plus className="w-4 h-4" />} onClick={() => setShowModal(true)}>
          Nuevo Lead
        </Button>
      </div>

      {/* KPIs Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPIWidget
          title="Leads Activos"
          value={filteredLeads.length}
          trend="up"
          trendValue="+5"
          description="Leads pendientes de seguimiento"
          color="blue"
        />
        <KPIWidget
          title="Tasa Conversión"
          value="28.5%"
          target="30%"
          trend="up"
          trendValue="+2.1%"
          description="Conversión a clientes"
          color="green"
        />
        <KPIWidget
          title="Valor Pipeline"
          value={new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            maximumFractionDigits: 0,
          }).format(
            filteredLeads.reduce((sum, lead) => sum + (lead.estimatedValue || 0), 0)
          )}
          description="Valor total de leads activos"
          color="purple"
        />
      </div>

      {/* Alerts */}
      {stats.high > 0 && (
        <Alert
          type="warning"
          title="Leads de Alta Prioridad"
          message={`Tienes ${stats.high} lead(s) de alta prioridad que requieren seguimiento.`}
          onClose={() => {}}
        />
      )}

      {/* Filters and View Controls */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          {(['table', 'kanban', 'reports'] as const).map((view) => (
            <Button
              key={view}
              size="sm"
              variant={viewType === view ? 'primary' : 'secondary'}
              onClick={() => setViewType(view)}
              icon={
                view === 'table'
                  ? <Zap className="w-4 h-4" />
                  : view === 'kanban'
                  ? <Kanban className="w-4 h-4" />
                  : <BarChart3 className="w-4 h-4" />
              }
            >
              {view === 'table' ? 'Tabla' : view === 'kanban' ? 'Kanban' : 'Reportes'}
            </Button>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap">
          <div className="relative flex-1 min-w-xs">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar leads..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos los Estados</option>
            {Object.entries(statusLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todas las Prioridades</option>
            {Object.entries(priorityLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          <Button size="sm" variant="secondary" icon={<Download className="w-4 h-4" />}>
            Exportar
          </Button>
        </div>
      </div>

      {/* Table View */}
      {viewType === 'table' && (
        <ReportSection
          title={`Leads (${filteredLeads.length})`}
          icon={<Zap className="w-5 h-5 text-blue-600" />}
        >
          {filteredLeads.length === 0 ? (
            <EmptyState
              title="Sin leads"
              description="No hay leads que coincidan con tu búsqueda"
              action={{
                label: 'Crear Lead',
                onClick: () => setShowModal(true),
              }}
            />
          ) : (
            <Table<Lead>
              columns={leadsColumns}
              data={filteredLeads}
              searchable={false}
              paginated={true}
              pageSize={15}
              actions={[
                {
                  label: 'Editar',
                  onClick: (lead) => handleEdit(lead),
                  variant: 'secondary',
                  icon: <Edit className="w-4 h-4" />,
                },
                {
                  label: 'Eliminar',
                  onClick: (lead) => handleDelete(lead.id),
                  variant: 'danger',
                  icon: <Trash2 className="w-4 h-4" />,
                },
              ]}
              onRowClick={(lead) => handleEdit(lead)}
            />
          )}
        </ReportSection>
      )}

      {/* Kanban View */}
      {viewType === 'kanban' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {Object.entries(statusLabels).map(([status, label]) => (
            <div key={status} className="bg-gray-50 rounded-lg p-4 min-h-96">
              <div className="mb-4 pb-3 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">{label}</h3>
                  <Badge variant={statusColors[status] || 'gray'}>
                    {leads.filter((l) => l.status === status).length}
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                {leads
                  .filter((l) => l.status === status)
                  .map((lead) => (
                    <Card key={lead.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <div className="space-y-2">
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{lead.contactName}</p>
                          <p className="text-xs text-gray-500">{lead.companyName}</p>
                        </div>

                        <div className="space-y-1 text-xs">
                          {lead.contactEmail && (
                            <div className="flex items-center gap-1 text-gray-600">
                              <Mail className="w-3 h-3" />
                              <span className="truncate">{lead.contactEmail}</span>
                            </div>
                          )}
                          {lead.contactPhone && (
                            <div className="flex items-center gap-1 text-gray-600">
                              <Phone className="w-3 h-3" />
                              <span>{lead.contactPhone}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                          <Badge variant={priorityColors[lead.priority || 'LOW'] || 'gray'} size="sm">
                            {priorityLabels[lead.priority || 'LOW']}
                          </Badge>
                          <button
                            onClick={() => handleEdit(lead)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        {lead.estimatedValue && (
                          <div className="text-xs font-semibold text-green-600 pt-1">
                            {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(
                              lead.estimatedValue
                            )}
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reports View */}
      {viewType === 'reports' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ReportSection title="Leads por Estado">
            <BarChart
              title=""
              data={[
                { label: 'Nuevo', value: stats.new },
                { label: 'Contactado', value: stats.contacted },
                { label: 'Calificado', value: stats.qualified },
                { label: 'Propuesta', value: stats.proposal },
                { label: 'Ganado', value: stats.won },
                { label: 'Perdido', value: stats.lost },
              ]}
              height={300}
            />
          </ReportSection>

          <ReportSection title="Leads por Prioridad">
            <BarChart
              title=""
              data={[
                { label: 'Alta', value: stats.high, color: '#ef4444' },
                { label: 'Media', value: stats.medium, color: '#f59e0b' },
                { label: 'Baja', value: stats.low, color: '#6b7280' },
              ]}
              height={300}
            />
          </ReportSection>

          <Card>
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Distribución de Estado</h3>
              {Object.entries(stats).map(([key, count]) => {
                if (!statusLabels[key.toUpperCase()]) return null;
                return (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{statusLabels[key.toUpperCase()]}</span>
                      <span className="text-sm font-semibold text-gray-900">{count}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${((count as number) / Math.max(filteredLeads.length, 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Resumen</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total de Leads</span>
                  <span className="font-semibold text-gray-900">{filteredLeads.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Valor Total del Pipeline</span>
                  <span className="font-semibold text-green-600">
                    {new Intl.NumberFormat('es-MX', {
                      style: 'currency',
                      currency: 'MXN',
                      maximumFractionDigits: 0,
                    }).format(filteredLeads.reduce((sum, l) => sum + (l.estimatedValue || 0), 0))}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Leads de Alta Prioridad</span>
                  <span className="font-semibold text-red-600">{stats.high}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Modal */}
      <LeadFormModal
        isOpen={showModal}
        onClose={handleCloseModal}
        onSave={handleSaveLead}
        lead={editingLead}
      />
    </div>
  );
}
