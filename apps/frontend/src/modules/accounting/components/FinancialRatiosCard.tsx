import { FinancialRatios } from '../accounting.types';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface FinancialRatiosCardProps {
  data: FinancialRatios | null;
}

export default function FinancialRatiosCard({ data }: FinancialRatiosCardProps) {
  if (!data) return null;

  const RatioItem = ({
    label,
    value,
    unit = '',
    benchmark = 0,
  }: {
    label: string;
    value: number;
    unit?: string;
    benchmark?: number;
  }) => {
    const isBetter = value >= benchmark;
    return (
      <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
        <div className="flex justify-between items-start">
          <p className="text-xs text-gray-600">{label}</p>
          {benchmark > 0 && (
            <div className={`flex items-center gap-1 text-xs ${isBetter ? 'text-green-600' : 'text-red-600'}`}>
              {isBetter ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
            </div>
          )}
        </div>
        <p className="text-lg font-bold text-gray-900 mt-1">
          {value.toFixed(2)}{unit}
        </p>
      </div>
    );
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-xl font-bold text-gray-900">Ratios Financieros</h2>
      </div>

      <div className="card-body">
        <div className="space-y-6">
          {/* Liquidez */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-blue-200">
              📊 Liquidez
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <RatioItem
                label="Razón Corriente"
                value={data.liquidity.currentRatio}
                benchmark={1.5}
              />
              <RatioItem
                label="Razón Rápida"
                value={data.liquidity.quickRatio}
                benchmark={1.0}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Miden la capacidad de pagar deudas a corto plazo
            </p>
          </div>

          {/* Rentabilidad */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-green-200">
              💰 Rentabilidad
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <RatioItem
                label="Margen Bruto"
                value={data.profitability.grossMargin}
                unit="%"
                benchmark={30}
              />
              <RatioItem
                label="Margen Neto"
                value={data.profitability.netMargin}
                unit="%"
                benchmark={10}
              />
              <RatioItem
                label="ROE (Capital)"
                value={data.profitability.roe}
                unit="%"
                benchmark={15}
              />
              <RatioItem
                label="ROA (Activos)"
                value={data.profitability.roa}
                unit="%"
                benchmark={10}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Miden la eficiencia en generar ganancias
            </p>
          </div>

          {/* Solvencia */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b-2 border-red-200">
              🔐 Solvencia
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <RatioItem
                label="Razón de Deuda"
                value={data.solvency.debtRatio}
                benchmark={0.6}
              />
              <RatioItem
                label="Deuda a Capital"
                value={data.solvency.debtToEquity}
                benchmark={1.0}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Miden la capacidad de pagar deudas a largo plazo
            </p>
          </div>
        </div>

        {/* Recomendaciones */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-2">📋 Interpretación</h4>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• <strong>Liquidez:</strong> Mayor a 1.5 es sano</li>
            <li>• <strong>Margen Neto:</strong> Mayor a 10% es bueno</li>
            <li>• <strong>ROE:</strong> Mayor a 15% es excelente</li>
            <li>• <strong>Deuda:</strong> Menor a 60% es prudente</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
