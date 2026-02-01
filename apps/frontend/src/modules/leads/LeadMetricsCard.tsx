import React from 'react';
import type { LeadMetrics } from './leads.types';

interface LeadMetricsCardProps {
  metrics: LeadMetrics;
}

export const LeadMetricsCard: React.FC<LeadMetricsCardProps> = ({ metrics }) => {
  const conversionPercentage = metrics.conversionRate.toFixed(1);
  const avgDays = Math.round(metrics.avgTimeToConversion / (1000 * 60 * 60 * 24));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Total Leads */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
        <p className="text-gray-600 text-sm font-medium">Total de Leads</p>
        <p className="text-3xl font-bold text-blue-600 mt-2">{metrics.totalLeads}</p>
        <p className="text-xs text-gray-500 mt-1">
          {metrics.newLeads} nuevos este período
        </p>
      </div>

      {/* Conversion Rate */}
      <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg">
        <p className="text-gray-600 text-sm font-medium">Tasa de Conversión</p>
        <p className="text-3xl font-bold text-green-600 mt-2">{conversionPercentage}%</p>
        <p className="text-xs text-gray-500 mt-1">
          {metrics.wonLeads} ganados, {metrics.lostLeads} perdidos
        </p>
      </div>

      {/* Avg Value */}
      <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-lg">
        <p className="text-gray-600 text-sm font-medium">Valor Promedio</p>
        <p className="text-3xl font-bold text-purple-600 mt-2">
          ${metrics.avgValue.toLocaleString('es-MX', { maximumFractionDigits: 0 })}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Total: ${metrics.totalValue.toLocaleString('es-MX', { maximumFractionDigits: 0 })}
        </p>
      </div>

      {/* Avg Time to Conversion */}
      <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-lg">
        <p className="text-gray-600 text-sm font-medium">Tiempo Promedio</p>
        <p className="text-3xl font-bold text-orange-600 mt-2">{avgDays}d</p>
        <p className="text-xs text-gray-500 mt-1">Días hasta conversión</p>
      </div>
    </div>
  );
};
