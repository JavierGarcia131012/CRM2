import { useState, useMemo } from 'react';
import { Plus, Search, Edit, Trash2, Users, Building2, Mail, Phone, Download, Zap, BarChart3 } from 'lucide-react';
import api from '@/shared/api/axios';
import toast from 'react-hot-toast';
import CustomerFormModal from './CustomerFormModal';
import { Customer } from './customers.types';
import { useCustomersList } from './useCustomersList';
import { Button, Card, Badge, Alert, Loader, EmptyState } from '@/shared/components/UIComponents';
import { Table, TableColumn } from '@/shared/components/Table';
import { BarChart, KPIWidget, ReportSection } from '@/shared/components/Charts';

export default function CustomersPage() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'INDIVIDUAL' | 'BUSINESS' | ''>('');
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [viewType, setViewType] = useState<'table' | 'reports'>('table');
  const { items: customers, loading, refetch } = useCustomersList();

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este cliente?')) return;
    try {
      await api.delete(`/crm/customers/${id}`);
      toast.success('Cliente eliminado');
      refetch();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const filteredCustomers = useMemo(() => {
    return customers.filter(c =>
      (!filterType || c.type === filterType) &&
      (c.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        c.companyName?.toLowerCase().includes(search.toLowerCase()) ||
        c.email?.toLowerCase().includes(search.toLowerCase()))
    );
  }, [customers, search, filterType]);

  const individualCount = customers.filter(c => c.type === 'INDIVIDUAL').length;
  const businessCount = customers.filter(c => c.type === 'BUSINESS').length;
  const totalCredit = customers.reduce((sum, c) => sum + (typeof c.creditLimit === 'number' ? c.creditLimit : 0), 0);
  const totalBalance = customers.reduce((sum, c) => sum + (typeof c.currentBalance === 'number' ? c.currentBalance : 0), 0);

  const customerColumns: TableColumn<Customer>[] = [
    {
      key: 'name',
      label: 'Nombre',
      sortable: true,
      render: (customer) => (
        <div>
          <p className="font-semibold text-gray-900">
            {customer.type === 'BUSINESS' ? customer.companyName : customer.fullName}
          </p>
          {customer.type === 'BUSINESS' && customer.fullName && (
            <p className="text-xs text-gray-500">{customer.fullName}</p>
          )}
        </div>
      ),
    },
    {
      key: 'type',
      label: 'Tipo',
      sortable: true,
      render: (customer) => (
        <Badge variant={customer.type === 'INDIVIDUAL' ? 'purple' : 'green'}>
          {customer.type === 'INDIVIDUAL' ? 'Persona' : 'Empresa'}
        </Badge>
      ),
    },
    {
      key: 'email',
      label: 'Contacto',
      sortable: true,
      render: (customer) => (
        <div className="text-sm space-y-1">
          {customer.email && (
            <div className="flex items-center gap-1 text-blue-600">
              <Mail className="w-4 h-4" />
              <span>{customer.email}</span>
            </div>
          )}
          {customer.phone && (
            <div className="flex items-center gap-1 text-gray-600">
              <Phone className="w-4 h-4" />
              <span>{customer.phone}</span>
            </div>
          )}
        </div>
      ),
    },
    {
      key: 'creditLimit',
      label: 'Límite de Crédito',
      sortable: true,
      render: (customer) => (
        <span className="font-semibold text-blue-600">
          ${(typeof customer.creditLimit === 'number' ? customer.creditLimit : 0).toLocaleString()}
        </span>
      ),
    },
    {
      key: 'currentBalance',
      label: 'Saldo',
      sortable: true,
      render: (customer) => {
        const balance = typeof customer.currentBalance === 'number' ? customer.currentBalance : 0;
        return (
          <span className={`font-semibold ${balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
            ${balance.toLocaleString()}
          </span>
        );
      },
    },
  ];

  // Type distribution
  const typeDistribution = [
    { label: 'Personas', value: individualCount, color: '#a78bfa' },
    { label: 'Empresas', value: businessCount, color: '#10b981' },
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
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Clientes</h1>
          <p className="text-gray-600 mt-1">Administra tu base de datos de clientes</p>
        </div>
        <Button variant="primary" icon={<Plus className="w-4 h-4" />} onClick={() => setShowModal(true)}>
          Nuevo Cliente
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPIWidget
          title="Total Clientes"
          value={customers.length}
          description="Clientes registrados"
          color="blue"
        />
        <KPIWidget
          title="Personas"
          value={individualCount}
          description="Clientes individuales"
          color="purple"
        />
        <KPIWidget
          title="Empresas"
          value={businessCount}
          description="Clientes empresariales"
          color="green"
        />
        <KPIWidget
          title="Crédito Total"
          value={new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            maximumFractionDigits: 0,
          }).format(totalCredit)}
          description="Límite de crédito disponible"
          color="orange"
        />
      </div>

      {/* Alerts */}
      {totalBalance > 0 && (
        <Alert
          type="warning"
          title="Saldo Pendiente"
          message={`Tienes $${totalBalance.toLocaleString()} en saldos pendientes de clientes.`}
          onClose={() => {}}
        />
      )}

      {/* View Controls and Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          {(['table', 'reports'] as const).map((view) => (
            <Button
              key={view}
              size="sm"
              variant={viewType === view ? 'primary' : 'secondary'}
              onClick={() => setViewType(view)}
              icon={view === 'table' ? <Zap className="w-4 h-4" /> : <BarChart3 className="w-4 h-4" />}
            >
              {view === 'table' ? 'Tabla' : 'Reportes'}
            </Button>
          ))}
        </div>

        <div className="flex gap-2 flex-wrap">
          <div className="relative flex-1 min-w-xs">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar clientes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as 'INDIVIDUAL' | 'BUSINESS' | '')}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos los Tipos</option>
            <option value="INDIVIDUAL">Personas</option>
            <option value="BUSINESS">Empresas</option>
          </select>

          <Button size="sm" variant="secondary" icon={<Download className="w-4 h-4" />}>
            Exportar
          </Button>
        </div>
      </div>

      {/* Table View */}
      {viewType === 'table' && (
        <ReportSection
          title={`Clientes (${filteredCustomers.length})`}
          icon={<Users className="w-5 h-5 text-blue-600" />}
        >
          {filteredCustomers.length === 0 ? (
            <EmptyState
              title="Sin clientes"
              description="No hay clientes que coincidan con tu búsqueda"
              action={{
                label: 'Crear Cliente',
                onClick: () => setShowModal(true),
              }}
            />
          ) : (
            <Table<Customer>
              columns={customerColumns}
              data={filteredCustomers}
              searchable={false}
              paginated={true}
              pageSize={15}
              actions={[
                {
                  label: 'Editar',
                  onClick: (customer) => handleEdit(customer),
                  variant: 'secondary',
                  icon: <Edit className="w-4 h-4" />,
                },
                {
                  label: 'Eliminar',
                  onClick: (customer) => handleDelete(customer.id),
                  variant: 'danger',
                  icon: <Trash2 className="w-4 h-4" />,
                },
              ]}
            />
          )}
        </ReportSection>
      )}

      {/* Reports View */}
      {viewType === 'reports' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ReportSection title="Distribución de Clientes por Tipo">
            <BarChart
              title=""
              data={typeDistribution}
              height={300}
            />
          </ReportSection>

          <Card>
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Resumen de Clientes</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Personas</span>
                  <span className="font-semibold text-purple-600">{individualCount}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full"
                    style={{ width: `${(individualCount / Math.max(customers.length, 1)) * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm text-gray-600">Empresas</span>
                  <span className="font-semibold text-green-600">{businessCount}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${(businessCount / Math.max(customers.length, 1)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Análisis Financiero</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Crédito Total</span>
                  <span className="font-semibold text-blue-600">
                    ${totalCredit.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saldo Pendiente</span>
                  <span className={`font-semibold ${totalBalance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    ${totalBalance.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-200">
                  <span className="text-gray-600">Disponible</span>
                  <span className="font-semibold text-green-600">
                    ${(totalCredit - totalBalance).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Top Clientes por Saldo</h3>
              {customers
                .sort((a, b) => (b.currentBalance || 0) - (a.currentBalance || 0))
                .slice(0, 5)
                .map((customer, idx) => (
                  <div key={customer.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">#{idx + 1}</span>
                      <span className="text-gray-700">
                        {customer.type === 'BUSINESS' ? customer.companyName : customer.fullName}
                      </span>
                    </div>
                    <span className="font-semibold text-red-600">
                      ${(customer.currentBalance || 0).toLocaleString()}
                    </span>
                  </div>
                ))
              }
            </div>
          </Card>
        </div>
      )}

      {/* Modal */}
      <CustomerFormModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingCustomer(null);
        }}
        customer={editingCustomer}
        onSuccess={() => {
          refetch();
          setEditingCustomer(null);
          setShowModal(false);
        }}
      />
    </div>
  );
}
