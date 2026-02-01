import { useState, useEffect } from 'react';
import { FileText, TrendingUp, TrendingDown, Calendar, Download, DollarSign, PieChart as PieChartIcon, Zap, BarChart3 } from 'lucide-react';
import api from '@/shared/api/axios';
import toast from 'react-hot-toast';
import { Button, Card, Badge, Loader } from '@/shared/components/UIComponents';
import { BarChart, LineChart, KPIWidget, ReportSection } from '@/shared/components/Charts';

interface Account {
  id: string;
  code: string;
  name: string;
  type: string;
  category: string;
  currentBalance: number;
}

interface IncomeStatement {
  revenue: number;
  cogs: number;
  grossProfit: number;
  grossMargin: number;
  expenses: number;
  netIncome: number;
}

interface BalanceSheet {
  assets: number;
  liabilities: number;
  equity: number;
  totalLiabilitiesAndEquity: number;
}

export default function AccountingPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [incomeStatement, setIncomeStatement] = useState<IncomeStatement | null>(null);
  const [balanceSheet, setBalanceSheet] = useState<BalanceSheet | null>(null);
  const [period, setPeriod] = useState('month');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'accounts'>('overview');

  useEffect(() => {
    fetchData();
  }, [period]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [accountsRes, incomeRes, balanceRes] = await Promise.all([
        api.get('/accounting/accounts'),
        api.get(`/accounting/income-statement?startDate=${getStartDate()}&endDate=${getEndDate()}`),
        api.get('/accounting/balance-sheet'),
      ]);
      setAccounts(accountsRes.data.data || []);
      setIncomeStatement(incomeRes.data.data);
      setBalanceSheet(balanceRes.data.data);
    } catch (err: any) {
      console.error('Error fetching accounting data:', err);
      toast.error(err.response?.data?.message || 'Error al cargar datos contables');
    } finally {
      setLoading(false);
    }
  };

  const getStartDate = () => {
    const now = new Date();
    if (period === 'month') {
      return new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    } else if (period === 'year') {
      return new Date(now.getFullYear(), 0, 1).toISOString();
    }
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7).toISOString();
  };

  const getEndDate = () => {
    return new Date().toISOString();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(amount);
  };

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
          <h1 className="text-3xl font-bold text-gray-900">Contabilidad y Finanzas</h1>
          <p className="text-gray-600 mt-1">Reportes financieros y estados contables</p>
        </div>
        <div className="flex gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="week">Última Semana</option>
            <option value="month">Este Mes</option>
            <option value="year">Este Año</option>
          </select>
          <Button size="sm" variant="secondary" icon={<Download className="w-4 h-4" />}>
            Exportar
          </Button>
        </div>
      </div>

      {/* View Tabs */}
      <div className="flex gap-2">
        {(['overview', 'accounts'] as const).map((tab) => (
          <Button
            key={tab}
            size="sm"
            variant={activeTab === tab ? 'primary' : 'secondary'}
            onClick={() => setActiveTab(tab)}
            icon={tab === 'overview' ? <Zap className="w-4 h-4" /> : <BarChart3 className="w-4 h-4" />}
          >
            {tab === 'overview' ? 'Estados Financieros' : 'Catálogo de Cuentas'}
          </Button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Balance Sheet Section */}
          {balanceSheet && (
            <ReportSection title="Balance General" icon={<DollarSign className="w-5 h-5 text-green-600" />}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <KPIWidget
                  title="Activos"
                  value={new Intl.NumberFormat('es-MX', {
                    style: 'currency',
                    currency: 'MXN',
                    maximumFractionDigits: 0,
                  }).format(balanceSheet.assets)}
                  description="Bienes y derechos"
                  color="blue"
                />
                <KPIWidget
                  title="Pasivos"
                  value={new Intl.NumberFormat('es-MX', {
                    style: 'currency',
                    currency: 'MXN',
                    maximumFractionDigits: 0,
                  }).format(balanceSheet.liabilities)}
                  description="Obligaciones"
                  color="red"
                />
                <KPIWidget
                  title="Capital"
                  value={new Intl.NumberFormat('es-MX', {
                    style: 'currency',
                    currency: 'MXN',
                    maximumFractionDigits: 0,
                  }).format(balanceSheet.equity)}
                  description="Patrimonio"
                  color="green"
                />
              </div>

              <Card>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Ecuación Contable</h3>
                  <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Activos = Pasivos + Capital</p>
                    <p className="font-mono text-sm text-gray-900">
                      {formatCurrency(balanceSheet.assets)} = {formatCurrency(balanceSheet.liabilities)} + {formatCurrency(balanceSheet.equity)}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="text-gray-600">Validación:</span>
                      <span className={`font-semibold ${Math.abs(balanceSheet.assets - (balanceSheet.liabilities + balanceSheet.equity)) < 0.01 ? 'text-green-600' : 'text-red-600'}`}>
                        {Math.abs(balanceSheet.assets - (balanceSheet.liabilities + balanceSheet.equity)) < 0.01 ? '✓ Balanceado' : '✗ Desbalanceado'}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </ReportSection>
          )}

          {/* Income Statement Section */}
          {incomeStatement && (
            <ReportSection title="Estado de Resultados" icon={<TrendingUp className="w-5 h-5 text-blue-600" />}>
              <Card>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700 font-medium">Ingresos por Ventas</span>
                    <span className="text-lg font-bold text-green-600">
                      {formatCurrency(incomeStatement.revenue)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">(-) Costo de Ventas</span>
                    <span className="text-lg font-semibold text-red-600">
                      {formatCurrency(incomeStatement.cogs)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b-2 border-gray-300">
                    <span className="text-gray-900 font-semibold">Utilidad Bruta</span>
                    <span className="text-xl font-bold text-blue-600">
                      {formatCurrency(incomeStatement.grossProfit)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">(-) Gastos de Operación</span>
                    <span className="text-lg font-semibold text-red-600">
                      {formatCurrency(incomeStatement.expenses)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-3 bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                    <span className="text-gray-900 font-bold text-lg">Utilidad Neta</span>
                    <span className={`text-2xl font-bold flex items-center gap-2 ${
                      incomeStatement.netIncome >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {incomeStatement.netIncome >= 0 ? (
                        <>
                          <TrendingUp className="w-6 h-6" />
                          {formatCurrency(incomeStatement.netIncome)}
                        </>
                      ) : (
                        <>
                          <TrendingDown className="w-6 h-6" />
                          {formatCurrency(Math.abs(incomeStatement.netIncome))}
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </Card>

              {/* Margins */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <Card>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Margen Bruto</p>
                    <p className="text-3xl font-bold text-blue-600">{incomeStatement.grossMargin.toFixed(1)}%</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {formatCurrency(incomeStatement.grossProfit)} / {formatCurrency(incomeStatement.revenue)}
                    </p>
                  </div>
                </Card>
                <Card>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Margen Neto</p>
                    <p className="text-3xl font-bold text-green-600">
                      {incomeStatement.revenue > 0
                        ? ((incomeStatement.netIncome / incomeStatement.revenue) * 100).toFixed(1)
                        : '0.0'}%
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {formatCurrency(incomeStatement.netIncome)} / {formatCurrency(incomeStatement.revenue)}
                    </p>
                  </div>
                </Card>
              </div>
            </ReportSection>
          )}

          {/* Financial Summary Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {incomeStatement && (
              <ReportSection title="Desglose de Ingresos y Gastos">
                <BarChart
                  title=""
                  data={[
                    { label: 'Ingresos', value: incomeStatement.revenue, color: '#10b981' },
                    { label: 'Costo de Ventas', value: incomeStatement.cogs, color: '#ef4444' },
                    { label: 'Gastos Operacionales', value: incomeStatement.expenses, color: '#f59e0b' },
                  ]}
                  height={250}
                />
              </ReportSection>
            )}

            {balanceSheet && (
              <ReportSection title="Composición del Balance">
                <BarChart
                  title=""
                  data={[
                    { label: 'Activos', value: balanceSheet.assets, color: '#3b82f6' },
                    { label: 'Pasivos', value: balanceSheet.liabilities, color: '#ef4444' },
                    { label: 'Capital', value: balanceSheet.equity, color: '#10b981' },
                  ]}
                  height={250}
                />
              </ReportSection>
            )}
          </div>
        </div>
      )}

      {/* Accounts Tab */}
      {activeTab === 'accounts' && (
        <div className="space-y-6">
          {['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'].map(type => {
            const typeAccounts = accounts.filter(a => a.type === type);
            const typeLabels: Record<string, string> = {
              ASSET: 'Activos',
              LIABILITY: 'Pasivos',
              EQUITY: 'Capital',
              REVENUE: 'Ingresos',
              EXPENSE: 'Gastos',
            };
            const typeColors: Record<string, 'blue' | 'red' | 'green' | 'yellow' | 'purple' | 'gray'> = {
              ASSET: 'blue',
              LIABILITY: 'red',
              EQUITY: 'green',
              REVENUE: 'yellow',
              EXPENSE: 'purple',
            };

            if (typeAccounts.length === 0) return null;

            return (
              <ReportSection key={type} title={typeLabels[type]}>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Código</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Cuenta</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Categoría</th>
                        <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Saldo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {typeAccounts.map(account => (
                        <tr key={account.id} className="border-t hover:bg-gray-50">
                          <td className="px-6 py-4 font-mono text-sm text-gray-600">{account.code}</td>
                          <td className="px-6 py-4 font-medium text-gray-900">{account.name}</td>
                          <td className="px-6 py-4">
                            <Badge variant={typeColors[type]}>{account.category}</Badge>
                          </td>
                          <td className="px-6 py-4 text-right font-semibold text-gray-900">
                            {formatCurrency(account.currentBalance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Summary Stats */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Total {typeLabels[type]}</span>
                    <span className="text-lg font-bold text-gray-900">
                      {formatCurrency(typeAccounts.reduce((sum, acc) => sum + acc.currentBalance, 0))}
                    </span>
                  </div>
                </div>
              </ReportSection>
            );
          })}
        </div>
      )}
    </div>
  );
}
