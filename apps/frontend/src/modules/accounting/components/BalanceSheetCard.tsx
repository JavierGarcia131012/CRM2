import { BalanceSheet } from '../accounting.types';

interface BalanceSheetCardProps {
  data: BalanceSheet | null;
}

export default function BalanceSheetCard({ data }: BalanceSheetCardProps) {
  if (!data) return null;

  const isBalanced = Math.abs(data.assets - (data.liabilities + data.equity)) < 0.01;

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Balance General</h2>
          <p className="text-sm text-gray-600 mt-1">
            Al {new Date(data.asOfDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="card-body">
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl">
            <p className="text-blue-100 mb-2 text-sm">ACTIVOS</p>
            <h3 className="text-3xl font-bold">${data.assets.toLocaleString()}</h3>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-6 rounded-xl">
            <p className="text-red-100 mb-2 text-sm">PASIVOS</p>
            <h3 className="text-3xl font-bold">${data.liabilities.toLocaleString()}</h3>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl">
            <p className="text-green-100 mb-2 text-sm">CAPITAL</p>
            <h3 className="text-3xl font-bold">${data.equity.toLocaleString()}</h3>
          </div>
        </div>

        {/* Ecuación Contable */}
        <div className={`p-4 rounded-lg border-2 ${
          isBalanced ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
        }`}>
          <p className={`text-sm font-semibold mb-2 ${
            isBalanced ? 'text-green-900' : 'text-red-900'
          }`}>
            Ecuación Contable: {isBalanced ? '✓ Balanceado' : '✗ Desbalanceado'}
          </p>
          <p className="text-lg font-semibold text-gray-900 font-mono">
            A = P + C
          </p>
          <p className={`text-sm mt-2 font-mono ${
            isBalanced ? 'text-green-700' : 'text-red-700'
          }`}>
            ${data.assets.toLocaleString()} = ${data.liabilities.toLocaleString()} + ${data.equity.toLocaleString()}
          </p>
        </div>

        {/* Detalles */}
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <p className="text-xs text-gray-600 uppercase tracking-wide mb-2">Activos Totales</p>
            <p className="text-2xl font-bold text-blue-600">
              ${data.assets.toLocaleString()}
            </p>
          </div>
          <div className="bg-red-50 p-4 rounded-lg border border-red-100">
            <p className="text-xs text-gray-600 uppercase tracking-wide mb-2">Pasivos Totales</p>
            <p className="text-2xl font-bold text-red-600">
              ${data.liabilities.toLocaleString()}
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <p className="text-xs text-gray-600 uppercase tracking-wide mb-2">Capital Total</p>
            <p className="text-2xl font-bold text-green-600">
              ${data.equity.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
