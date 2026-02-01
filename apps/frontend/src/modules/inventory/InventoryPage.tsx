import { useState, useMemo } from 'react';
import { Plus, Search, Edit, Trash2, Package, AlertTriangle, TrendingUp, Filter, Download, Eye, Zap, BarChart3 } from 'lucide-react';
import api from '@/shared/api/axios';
import toast from 'react-hot-toast';
import ProductFormModal from './ProductFormModal';
import { Product } from './inventory.types';
import { useInventoryList } from './useInventoryList';
import { Button, Card, StatsCard, Alert, Loader, EmptyState, Badge } from '@/shared/components/UIComponents';
import { Table, TableColumn } from '@/shared/components/Table';
import { BarChart, KPIWidget, ReportSection } from '@/shared/components/Charts';

export default function InventoryPage() {
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewType, setViewType] = useState<'table' | 'reports'>('table');
  const { items: products, loading, refetch } = useInventoryList();

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    try {
      await api.delete(`/inventory/products/${id}`);
      toast.success('Producto eliminado');
      refetch();
    } catch (error) {
      toast.error('Error al eliminar');
    }
  };

  const lowStockProducts = products.filter(p => (p.currentStock || 0) <= (p.minStock || 5));
  const outOfStockProducts = products.filter(p => (p.currentStock || 0) === 0);
  const categories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));
  const totalValue = products.reduce((sum, p) => sum + ((typeof p.salePrice === 'number' ? p.salePrice : 0) * (p.currentStock || 0)), 0);

  const filteredProducts = useMemo(() => {
    return products.filter(p =>
      (!filterCategory || p.category === filterCategory) &&
      (p.name?.toLowerCase().includes(search.toLowerCase()) ||
        p.sku?.toLowerCase().includes(search.toLowerCase()))
    );
  }, [products, search, filterCategory]);

  const productColumns: TableColumn<Product>[] = [
    {
      key: 'name',
      label: 'Producto',
      sortable: true,
      render: (product) => (
        <div>
          <p className="font-semibold text-gray-900">{product.name}</p>
          <p className="text-xs text-gray-500">{product.description}</p>
        </div>
      ),
    },
    {
      key: 'sku',
      label: 'SKU',
      sortable: true,
      render: (product) => <span className="font-mono text-sm text-gray-600">{product.sku}</span>,
    },
    {
      key: 'category',
      label: 'Categoría',
      sortable: true,
      render: (product) => <Badge variant="gray">{product.category || '-'}</Badge>,
    },
    {
      key: 'salePrice',
      label: 'Precio Venta',
      sortable: true,
      render: (product) => (
        <span className="font-semibold text-green-600">
          ${product.salePrice?.toLocaleString() || '0'}
        </span>
      ),
    },
    {
      key: 'currentStock',
      label: 'Stock',
      sortable: true,
      render: (product) => {
        const stock = product.currentStock || 0;
        const minStock = product.minStock || 5;
        let variant: 'success' | 'warning' | 'danger' = 'success';
        if (stock === 0) variant = 'danger';
        else if (stock <= minStock) variant = 'warning';
        return <Badge variant={variant}>{stock} {product.unit || 'PZA'}</Badge>;
      },
    },
  ];

  // Category stats for charts
  const categoryStats = categories.map(cat => ({
    label: cat,
    value: products.filter(p => p.category === cat).length,
  }));

  // Stock distribution
  const stockDistribution = [
    { label: 'En Stock', value: products.filter(p => (p.currentStock || 0) > (p.minStock || 5)).length, color: '#10b981' },
    { label: 'Stock Bajo', value: lowStockProducts.length, color: '#f59e0b' },
    { label: 'Agotado', value: outOfStockProducts.length, color: '#ef4444' },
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
          <h1 className="text-3xl font-bold text-gray-900">Gestión de Inventario</h1>
          <p className="text-gray-600 mt-1">Controla tu stock de productos</p>
        </div>
        <Button variant="primary" icon={<Plus className="w-4 h-4" />} onClick={() => setShowModal(true)}>
          Nuevo Producto
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPIWidget
          title="Total Productos"
          value={products.length}
          description="Productos en el sistema"
          color="blue"
        />
        <KPIWidget
          title="Stock Bajo"
          value={lowStockProducts.length}
          description={`${outOfStockProducts.length} agotados`}
          trend={outOfStockProducts.length > 0 ? 'down' : 'neutral'}
          color="orange"
        />
        <KPIWidget
          title="Valor Total Inventario"
          value={new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            maximumFractionDigits: 0,
          }).format(totalValue)}
          description="Valor en existencias"
          color="green"
        />
        <KPIWidget
          title="Categorías"
          value={categories.length}
          description="Categorías activas"
          color="purple"
        />
      </div>

      {/* Alerts */}
      {outOfStockProducts.length > 0 && (
        <Alert
          type="danger"
          title="Productos Agotados"
          message={`Tienes ${outOfStockProducts.length} producto(s) sin stock que necesitan reabastecimiento.`}
          onClose={() => {}}
        />
      )}

      {lowStockProducts.length > 0 && (
        <Alert
          type="warning"
          title="Stock Bajo"
          message={`${lowStockProducts.length} producto(s) con stock bajo. Considera hacer un reorden.`}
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
              placeholder="Buscar por nombre o SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todas las Categorías</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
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
          title={`Productos (${filteredProducts.length})`}
          icon={<Package className="w-5 h-5 text-blue-600" />}
        >
          {filteredProducts.length === 0 ? (
            <EmptyState
              title="Sin productos"
              description="No hay productos que coincidan con tu búsqueda"
              action={{
                label: 'Crear Producto',
                onClick: () => setShowModal(true),
              }}
            />
          ) : (
            <Table<Product>
              columns={productColumns}
              data={filteredProducts}
              searchable={false}
              paginated={true}
              pageSize={15}
              actions={[
                {
                  label: 'Editar',
                  onClick: (product) => handleEdit(product),
                  variant: 'secondary',
                  icon: <Edit className="w-4 h-4" />,
                },
                {
                  label: 'Eliminar',
                  onClick: (product) => handleDelete(product.id),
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
          <ReportSection title="Productos por Categoría">
            <BarChart
              title=""
              data={categoryStats}
              height={300}
            />
          </ReportSection>

          <ReportSection title="Distribución de Stock">
            <BarChart
              title=""
              data={stockDistribution}
              height={300}
            />
          </ReportSection>

          <Card>
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Resumen de Stock</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Productos en Stock</span>
                  <span className="font-semibold text-green-600">
                    {products.filter(p => (p.currentStock || 0) > (p.minStock || 5)).length}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{
                      width: `${((products.filter(p => (p.currentStock || 0) > (p.minStock || 5)).length) / Math.max(products.length, 1)) * 100}%`,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm text-gray-600">Stock Bajo</span>
                  <span className="font-semibold text-orange-600">{lowStockProducts.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-orange-600 h-2 rounded-full"
                    style={{ width: `${(lowStockProducts.length / Math.max(products.length, 1)) * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm text-gray-600">Agotados</span>
                  <span className="font-semibold text-red-600">{outOfStockProducts.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-600 h-2 rounded-full"
                    style={{ width: `${(outOfStockProducts.length / Math.max(products.length, 1)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Top Categorías por Valor</h3>
              {categories.slice(0, 5).map((cat) => {
                const catValue = products
                  .filter(p => p.category === cat)
                  .reduce((sum, p) => sum + ((p.salePrice || 0) * (p.currentStock || 0)), 0);
                return (
                  <div key={cat} className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{cat}</span>
                    <span className="font-semibold text-green-600">
                      ${(catValue / 1000).toFixed(1)}k
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {/* Modal */}
      <ProductFormModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingProduct(null);
        }}
        product={editingProduct}
        onSuccess={() => {
          refetch();
          setEditingProduct(null);
          setShowModal(false);
        }}
      />
    </div>
  );
}
