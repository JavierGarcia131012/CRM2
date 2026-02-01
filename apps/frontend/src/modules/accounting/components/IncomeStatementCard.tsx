import { IncomeStatement } from '../accounting.types';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface IncomeStatementProps {
  data: IncomeStatement | null;
}

export default function IncomeStatementCard({ data }: IncomeStatementProps) {
  if (!data) return null;

  const isProfit = data.netIncome >= 0;

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Estado de Resultados</h2>
          <p className="text-sm text-gray-600 mt-1">
            {new Date(data.period.startDate).toLocaleDateString()} -{' '}
            {new Date(data.period.endDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="card-body">
        <div className="space-y-4">
          {/* Ingresos */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-gray-700 font-medium">Ingresos por Ventas</span>
            <span className="text-lg font-bold text-green-600">
              ${data.revenue.toLocaleString()}
            </span>
          </div>

          {/* Costo de Ventas */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-gray-700">(-) Costo de Ventas</span>
            <span className="text-lg font-semibold text-red-600">
              ${data.cogs.toLocaleString()}
            </span>
          </div>

          {/* Utilidad Bruta */}
          <div className="flex justify-between items-center pb-3 border-b-2 border-gray-300">
            <span className="text-gray-900 font-semibold">Utilidad Bruta</span>
            <span className="text-xl font-bold text-blue-600">
              ${data.grossProfit.toLocaleString()}
            </span>
          </div>

          {/* Gastos de Operación */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-gray-700">(-) Gastos de Operación</span>
            <span className="text-lg font-semibold text-red-600">
              ${data.expenses.toLocaleString()}
            </span>
          </div>

          {/* Utilidad Neta */}
          <div className={`flex justify-between items-center pt-3 p-4 rounded-lg ${
            isProfit
              ? 'bg-gradient-to-r from-green-50 to-green-100'
              : 'bg-gradient-to-r from-red-50 to-red-100'
          }`}>
            <span className="text-gray-900 font-bold text-lg">Utilidad Neta</span>
            <span className={`text-2xl font-bold flex items-center gap-2 ${
              isProfit ? 'text-green-600' : 'text-red-600'
            }`}>
              {isProfit ? (
                <TrendingUp className="w-6 h-6" />
              ) : (
                <TrendingDown className="w-6 h-6" />
              )}
              {isProfit ? '+' : '-'}${Math.abs(data.netIncome).toLocaleString()}
            </span>
          </div>

          {/* Márgenes */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <p className="text-sm text-gray-600 mb-1">Margen Bruto</p>
              <p className="text-2xl font-bold text-blue-600">
                {data.revenue > 0 ? ((data.grossProfit / data.revenue) * 100).toFixed(1) : '0'}%
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <p className="text-sm text-gray-600 mb-1">Margen Neto</p>
              <p className="text-2xl font-bold text-green-600">
                {data.revenue > 0 ? ((data.netIncome / data.revenue) * 100).toFixed(1) : '0'}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
