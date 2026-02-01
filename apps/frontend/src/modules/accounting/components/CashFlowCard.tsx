import { CashFlow } from '../accounting.types';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface CashFlowCardProps {
  data: CashFlow | null;
}

export default function CashFlowCard({ data }: CashFlowCardProps) {
  if (!data) return null;

  const isPositive = data.netCashFlow >= 0;

  const CashFlowItem = ({
    label,
    amount,
    type,
  }: {
    label: string;
    amount: number;
    type: 'operating' | 'investing' | 'financing' | 'net';
  }) => {
    const colors = {
      operating: 'from-blue-500 to-blue-600',
      investing: 'from-purple-500 to-purple-600',
      financing: 'from-green-500 to-green-600',
      net: isPositive ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600',
    };

    return (
      <div className={`bg-gradient-to-br ${colors[type]} text-white p-4 rounded-lg`}>
        <p className="text-sm opacity-90 mb-1">{label}</p>
        <div className="flex items-end justify-between">
          <p className="text-2xl font-bold">
            {amount >= 0 ? '+' : '-'}${Math.abs(amount).toLocaleString()}
          </p>
          {amount >= 0 ? (
            <ArrowUp className="w-6 h-6 opacity-75" />
          ) : (
            <ArrowDown className="w-6 h-6 opacity-75" />
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Estado de Flujo de Caja</h2>
          <p className="text-sm text-gray-600 mt-1">
            {new Date(data.period.startDate).toLocaleDateString()} -{' '}
            {new Date(data.period.endDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="card-body">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <CashFlowItem
            label="Flujo Operativo"
            amount={data.operatingCash}
            type="operating"
          />
          <CashFlowItem
            label="Flujo de Inversión"
            amount={data.investingCash}
            type="investing"
          />
          <CashFlowItem
            label="Flujo de Financiamiento"
            amount={data.financingCash}
            type="financing"
          />
          <CashFlowItem
            label="Flujo Neto"
            amount={data.netCashFlow}
            type="net"
          />
        </div>

        {/* Análisis Detallado */}
        <div className={`p-4 rounded-lg border-2 ${
          isPositive ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
        }`}>
          <p className={`text-sm font-semibold mb-2 ${
            isPositive ? 'text-green-900' : 'text-red-900'
          }`}>
            {isPositive ? '✓ Flujo de caja positivo' : '✗ Flujo de caja negativo'}
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-3">
            <div>
              <p className="text-xs text-gray-600 mb-1">Operaciones</p>
              <p className={`text-lg font-bold ${
                data.operatingCash >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {data.operatingCash >= 0 ? '+' : ''}${data.operatingCash.toLocaleString()}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {data.operatingCash >= 0
                  ? 'Las operaciones generan efectivo'
                  : 'Las operaciones consumen efectivo'}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Inversiones</p>
              <p className={`text-lg font-bold ${
                data.investingCash >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {data.investingCash >= 0 ? '+' : ''}${data.investingCash.toLocaleString()}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {data.investingCash >= 0
                  ? 'Venta de activos'
                  : 'Compra de activos'}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Financiamiento</p>
              <p className={`text-lg font-bold ${
                data.financingCash >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {data.financingCash >= 0 ? '+' : ''}${data.financingCash.toLocaleString()}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {data.financingCash >= 0
                  ? 'Financiamiento neto'
                  : 'Pagos de deuda'}
              </p>
            </div>
          </div>
        </div>

        {/* Indicador de Salud */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-900 font-semibold mb-2">💡 Situación de Tesorería</p>
          <p className="text-sm text-blue-800">
            {data.netCashFlow > 0
              ? 'Su empresa tiene saldo positivo de efectivo. Puede invertir o distribuir dividendos.'
              : data.netCashFlow < 0
              ? 'Su empresa tiene saldo negativo. Considere revisar costos o buscar financiamiento.'
              : 'Su empresa está en equilibrio de caja.'}
          </p>
        </div>
      </div>
    </div>
  );
}
