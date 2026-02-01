import { TrendingUp, TrendingDown } from 'lucide-react';
import { Account } from '../accounting.types';

interface AccountCardProps {
  account: Account;
  onClick?: () => void;
}

export default function AccountCard({ account, onClick }: AccountCardProps) {
  const isPositive = account.balance >= 0;
  const accountTypeColor = {
    ASSET: 'from-blue-500 to-blue-600',
    LIABILITY: 'from-red-500 to-red-600',
    EQUITY: 'from-green-500 to-green-600',
    REVENUE: 'from-purple-500 to-purple-600',
    EXPENSE: 'from-orange-500 to-orange-600',
  };

  const accountTypeBg = {
    ASSET: 'bg-blue-50',
    LIABILITY: 'bg-red-50',
    EQUITY: 'bg-green-50',
    REVENUE: 'bg-purple-50',
    EXPENSE: 'bg-orange-50',
  };

  const typeLabel = {
    ASSET: 'Activo',
    LIABILITY: 'Pasivo',
    EQUITY: 'Capital',
    REVENUE: 'Ingreso',
    EXPENSE: 'Gasto',
  };

  return (
    <div
      onClick={onClick}
      className={`p-6 rounded-xl cursor-pointer transition-all transform hover:scale-105 ${
        onClick ? 'cursor-pointer hover:shadow-lg' : ''
      } ${accountTypeBg[account.type]}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">{typeLabel[account.type]}</p>
          <h3 className="text-lg font-bold text-gray-900">{account.name}</h3>
        </div>
        <span className="text-xs px-3 py-1 bg-white rounded-full font-mono text-gray-700">
          {account.code}
        </span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-gray-500 mb-1">Saldo</p>
          <p className={`text-2xl font-bold ${isPositive ? 'text-gray-900' : 'text-red-600'}`}>
            ${Math.abs(account.balance).toLocaleString()}
          </p>
        </div>
        {isPositive ? (
          <TrendingUp className="w-6 h-6 text-green-500" />
        ) : (
          <TrendingDown className="w-6 h-6 text-red-500" />
        )}
      </div>

      {account.description && (
        <p className="text-xs text-gray-600 mt-3 border-t border-gray-200 pt-3">
          {account.description}
        </p>
      )}
    </div>
  );
}
