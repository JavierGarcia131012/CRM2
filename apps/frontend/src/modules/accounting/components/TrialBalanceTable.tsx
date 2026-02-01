import { TrialBalance } from '../accounting.types';

interface TrialBalanceTableProps {
  data: TrialBalance | null;
}

export default function TrialBalanceTable({ data }: TrialBalanceTableProps) {
  if (!data) return null;

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'ASSET':
        return 'text-blue-600 bg-blue-50';
      case 'LIABILITY':
        return 'text-red-600 bg-red-50';
      case 'EQUITY':
        return 'text-green-600 bg-green-50';
      case 'REVENUE':
        return 'text-purple-600 bg-purple-50';
      case 'EXPENSE':
        return 'text-orange-600 bg-orange-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'ASSET':
        return 'Activo';
      case 'LIABILITY':
        return 'Pasivo';
      case 'EQUITY':
        return 'Capital';
      case 'REVENUE':
        return 'Ingreso';
      case 'EXPENSE':
        return 'Gasto';
      default:
        return type;
    }
  };

  return (
    <div className="card">
      <div className="card-header flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Balance de Comprobación</h2>
          <p className="text-sm text-gray-600 mt-1">
            Al {new Date(data.asOfDate).toLocaleDateString()}
          </p>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
          data.balanced
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {data.balanced ? '✓ Balanceado' : '✗ Desbalanceado'}
        </div>
      </div>

      <div className="card-body p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b-2 border-gray-300">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Código</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Cuenta</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Tipo</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Débitos</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Créditos</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Saldo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data.accounts.map(account => (
                <tr key={account.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-sm text-gray-600">{account.code}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{account.name}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getTypeColor(account.type)}`}>
                      {getTypeLabel(account.type)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-sm">
                    {account.debits > 0 ? `$${account.debits.toLocaleString()}` : '-'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-sm">
                    {account.credits > 0 ? `$${account.credits.toLocaleString()}` : '-'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-sm font-semibold">
                    <span className={account.balance >= 0 ? 'text-gray-900' : 'text-red-600'}>
                      ${Math.abs(account.balance).toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-100 border-t-2 border-gray-300">
              <tr>
                <td colSpan={3} className="px-4 py-3 font-bold text-gray-900">
                  TOTALES
                </td>
                <td className="px-4 py-3 text-right font-mono text-sm font-bold">
                  ${data.totalDebits.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right font-mono text-sm font-bold">
                  ${data.totalCredits.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right font-mono text-sm font-bold">
                  <span className={data.balanced ? 'text-green-600' : 'text-red-600'}>
                    Diferencia: ${Math.abs(data.totalDebits - data.totalCredits).toLocaleString()}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
