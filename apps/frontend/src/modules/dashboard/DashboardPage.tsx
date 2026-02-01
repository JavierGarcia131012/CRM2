import { useEffect, useState } from 'react';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Download,
  Filter,
} from 'lucide-react';
import { useAuthStore } from '@/shared/stores/authStore';
import api from '@/shared/api/axios';
import {
  StatsCard,
  Card,
  Button,
  Badge,
  Alert,
  Loader,
} from '@/shared/components/UIComponents';
import { BarChart, LineChart, PieChart, KPIWidget, ReportSection } from '@/shared/components/Charts';
import { Table, TableColumn } from '@/shared/components/Table';

interface DashboardStats {
  totalSales: number;
  totalRevenue: number;
  avgTicket: number;
  topProducts: any[];
}

interface SalesData {
  name: string;
  ventas: number;
  ingresos: number;
  clientes: number;
}

interface Product {
  id: string;
  name: string;
  sales: number;
  revenue: number;
  growth: number;
  status: 'bestseller' | 'trending' | 'normal';
}

interface Activity {
  id: string;
  action: string;
  amount: string;
  time: string;
  type: 'success' | 'warning' | 'error' | 'info';
  icon?: React.ReactNode;
}

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<'day' | 'week' | 'month' | 'year'>('month');

  useEffect(() => {
    fetchDashboardData();
  }, [selectedPeriod]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/pos/dashboard?period=${selectedPeriod}`);
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const salesData: SalesData[] = [
    { name: 'Lun', ventas: 45, ingresos: 65000, clientes: 12 },
    { name: 'Mar', ventas: 52, ingresos: 78000, clientes: 15 },
    { name: 'Mié', ventas: 61, ingresos: 92000, clientes: 18 },
    { name: 'Jue', ventas: 48, ingresos: 71000, clientes: 14 },
    { name: 'Vie', ventas: 73, ingresos: 105000, clientes: 22 },
    { name: 'Sáb', ventas: 88, ingresos: 125000, clientes: 26 },
    { name: 'Dom', ventas: 67, ingresos: 95000, clientes: 19 },
  ];

  const topProducts: Product[] = [
    { id: '1', name: 'Laptop Pro 16"', sales: 156, revenue: 234000, growth: 12, status: 'bestseller' },
    { id: '2', name: 'Monitor 4K 32"', sales: 89, revenue: 89000, growth: 8, status: 'trending' },
    { id: '3', name: 'Teclado Mecánico RGB', sales: 234, revenue: 35100, growth: 25, status: 'bestseller' },
    { id: '4', name: 'Mouse Wireless Pro', sales: 198, revenue: 9900, growth: 15, status: 'trending' },
    { id: '5', name: 'Monitor Curvo 34"', sales: 76, revenue: 120000, growth: -5, status: 'normal' },
  ];

  const recentActivities: Activity[] = [
    { id: '1', action: 'Nueva venta registrada', amount: '$12,000', time: 'Hace 5 min', type: 'success', icon: <ShoppingCart className="w-4 h-4" /> },
    { id: '2', action: 'Cliente nuevo registrado', amount: 'María González', time: 'Hace 15 min', type: 'info', icon: <Users className="w-4 h-4" /> },
    { id: '3', action: 'Producto sin stock', amount: 'Mouse USB', time: 'Hace 32 min', type: 'warning', icon: <Package className="w-4 h-4" /> },
    { id: '4', action: 'Caja cerrada correctamente', amount: '$145,000', time: 'Hace 1 hora', type: 'success', icon: <DollarSign className="w-4 h-4" /> },
    { id: '5', action: 'Inventario actualizado', amount: '45 productos', time: 'Hace 2 horas', type: 'info', icon: <Package className="w-4 h-4" /> },
  ];

  const productCategories = [
    { label: 'Laptops', value: 2340000, color: '#3b82f6' },
    { label: 'Monitores', value: 1890000, color: '#10b981' },
    { label: 'Periféricos', value: 890000, color: '#f59e0b' },
    { label: 'Accesorios', value: 450000, color: '#8b5cf6' },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const productColumns: TableColumn<Product>[] = [
    {
      key: 'name',
      label: 'Producto',
      sortable: true,
      width: '35%',
    },
    {
      key: 'sales',
      label: 'Ventas',
      sortable: true,
      align: 'right',
      render: (value) => `${value} unidades`,
    },
    {
      key: 'revenue',
      label: 'Ingresos',
      sortable: true,
      align: 'right',
      render: (value) => formatCurrency(value),
    },
    {
      key: 'growth',
      label: 'Crecimiento',
      sortable: true,
      align: 'center',
      render: (value) => (
        <div className="flex items-center justify-center gap-1">
          {value > 0 ? (
            <ArrowUpRight className="w-4 h-4 text-green-600" />
          ) : (
            <ArrowDownRight className="w-4 h-4 text-red-600" />
          )}
          <span className={value > 0 ? 'text-green-600' : 'text-red-600'}>
            {Math.abs(value)}%
          </span>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Estado',
      align: 'center',
      render: (value: string) => (
        <Badge
          variant={
            value === 'bestseller'
              ? 'success'
              : value === 'trending'
              ? 'primary'
              : 'gray'
          }
        >
          {value === 'bestseller' ? 'Top Vendido' : value === 'trending' ? 'Tendencia' : 'Normal'}
        </Badge>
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
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white shadow-lg">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-2">
            ¡Bienvenido de vuelta, {user?.firstName || user?.username}! 👋
          </h1>
          <p className="text-blue-100 text-lg">Aquí está el resumen de tu negocio hoy</p>
        </div>
        <div className="absolute right-0 top-0 -mr-16 -mt-16 opacity-10">
          <BarChart3 className="w-64 h-64" />
        </div>
      </div>

      {/* Period Filter */}
      <div className="flex gap-2">
        {(['day', 'week', 'month', 'year'] as const).map((period) => (
          <Button
            key={period}
            variant={selectedPeriod === period ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setSelectedPeriod(period)}
          >
            {period === 'day'
              ? 'Hoy'
              : period === 'week'
              ? 'Esta Semana'
              : period === 'month'
              ? 'Este Mes'
              : 'Este Año'}
          </Button>
        ))}
      </div>

      {/* Primary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Ventas"
          value={stats?.totalSales || 0}
          trend="up"
          trendValue="+12%"
          icon={<ShoppingCart className="w-6 h-6" />}
          color="blue"
        />
        <StatsCard
          title="Ingresos"
          value={formatCurrency(stats?.totalRevenue || 0)}
          trend="up"
          trendValue="+18%"
          icon={<DollarSign className="w-6 h-6" />}
          color="green"
        />
        <StatsCard
          title="Ticket Promedio"
          value={formatCurrency(stats?.avgTicket || 0)}
          trend="down"
          trendValue="-3%"
          icon={<TrendingUp className="w-6 h-6" />}
          color="yellow"
        />
        <StatsCard
          title="Productos en Stock"
          value={1234}
          trend="neutral"
          trendValue="±0%"
          icon={<Package className="w-6 h-6" />}
          color="purple"
        />
      </div>

      {/* Alerts */}
      <div className="space-y-3">
        <Alert
          type="warning"
          title="Stock Bajo"
          message="5 productos tienen stock bajo. Por favor, gestiona el inventario."
          onClose={() => {}}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReportSection title="Ventas por Día">
          <BarChart
            title=""
            data={salesData.map((d) => ({
              label: d.name,
              value: d.ventas,
              color: '#3b82f6',
            }))}
            height={300}
            showValues={true}
          />
        </ReportSection>

        <ReportSection title="Ingresos Diarios">
          <LineChart
            title=""
            data={salesData.map((d) => ({
              label: d.name,
              value: d.ingresos,
            }))}
            height={300}
            color="#10b981"
          />
        </ReportSection>

        <ReportSection title="Ventas por Categoría">
          <PieChart
            title=""
            data={productCategories}
            showLegend={true}
          />
        </ReportSection>

        <div className="space-y-4">
          <div className="text-lg font-semibold text-gray-900">Métricas Clave</div>
          <KPIWidget
            title="Conversión"
            value="3.2%"
            target="4.0%"
            trend="down"
            trendValue="-0.8%"
            description="Tasa de conversión del sitio web"
            color="red"
          />
          <KPIWidget
            title="Clientes Nuevos"
            value="128"
            trend="up"
            trendValue="+24%"
            description="Nuevos clientes esta semana"
            color="green"
          />
        </div>
      </div>

      {/* Top Products Table */}
      <ReportSection
        title="Productos Más Vendidos"
        icon={<TrendingUp className="w-5 h-5 text-blue-600" />}
        exportable={true}
        onExport={() => {
          console.log('Exporting top products...');
        }}
      >
        <Table<Product>
          columns={productColumns}
          data={topProducts}
          searchable={true}
          paginated={true}
          pageSize={10}
          actions={[
            {
              label: 'Ver',
              onClick: (product) => console.log('View:', product),
              variant: 'secondary',
              icon: <Eye className="w-4 h-4" />,
            },
          ]}
          onRowClick={(product) => {
            console.log('Product clicked:', product);
          }}
        />
      </ReportSection>

      {/* Recent Activities */}
      <Card
        title="Actividades Recientes"
        icon={<ShoppingCart className="w-5 h-5 text-blue-600" />}
        headerAction={
          <Button size="sm" variant="ghost" icon={<Filter className="w-4 h-4" />}>
            Filtrar
          </Button>
        }
      >
        <div className="space-y-3">
          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                {activity.icon && (
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    {activity.icon}
                  </div>
                )}
                <div>
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
              <Badge
                variant={
                  activity.type === 'success'
                    ? 'success'
                    : activity.type === 'warning'
                    ? 'warning'
                    : 'info'
                }
              >
                {activity.amount}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Export Section */}
      <div className="flex gap-3">
        <Button variant="secondary" icon={<Download className="w-4 h-4" />}>
          Descargar Reporte
        </Button>
        <Button variant="ghost">Ver Más Opciones</Button>
      </div>
    </div>
  );
}
