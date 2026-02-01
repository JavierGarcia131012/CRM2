import React from 'react';
import type { LeadPipeline } from './leads.types';

interface LeadPipelineChartProps {
  pipeline: LeadPipeline[];
}

const STATUS_LABELS: Record<string, string> = {
  NEW: 'Nuevo',
  CONTACTED: 'Contactado',
  QUALIFIED: 'Calificado',
  PROPOSAL: 'Propuesta',
  NEGOTIATION: 'Negociación',
  WON: 'Ganado',
  LOST: 'Perdido',
};

const STATUS_COLORS: Record<string, string> = {
  NEW: '#e5e7eb',
  CONTACTED: '#93c5fd',
  QUALIFIED: '#d8b4fe',
  PROPOSAL: '#fcd34d',
  NEGOTIATION: '#fed7aa',
  WON: '#86efac',
  LOST: '#fca5a5',
};

export const LeadPipelineChart: React.FC<LeadPipelineChartProps> = ({ pipeline }) => {
  const maxCount = Math.max(...pipeline.map((p) => p.count), 1);
  const maxValue = Math.max(...pipeline.map((p) => p.totalValue), 1);

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-bold mb-6">Pipeline de Leads</h3>

      <div className="space-y-6">
        {pipeline.map((stage) => {
          const countPercentage = (stage.count / maxCount) * 100;

          return (
            <div key={stage.status}>
              {/* Nombre del Status */}
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-700">
                  {STATUS_LABELS[stage.status] || stage.status}
                </span>
                <span className="text-sm text-gray-500">
                  {stage.count} leads - ${stage.totalValue.toLocaleString('es-MX')}
                </span>
              </div>

              {/* Barra de Cantidad */}
              <div className="mb-2 bg-gray-100 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full transition-all"
                  style={{
                    width: `${countPercentage}%`,
                    backgroundColor: STATUS_COLORS[stage.status],
                  }}
                />
              </div>

              {/* Estadísticas */}
              <div className="text-xs text-gray-500">
                Valor promedio: ${stage.avgValue.toLocaleString('es-MX', { maximumFractionDigits: 0 })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
