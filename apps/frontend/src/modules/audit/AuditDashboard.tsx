import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Activity, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface AuditStats {
  totalActions: number;
  successRate: string;
  failureCount: number;
  actionsByType: Record<string, number>;
  topUsers: Array<{ userId: string; count: number }>;
  recentErrors: Array<{ id: string; action: string; error: string; timestamp: string }>;
}

export function AuditDashboard() {
  const [period, setPeriod] = useState(7); // días

  const { data: stats, isLoading, error } = useQuery<AuditStats>({
    queryKey: ['auditStats', period],
    queryFn: async () => {
      const response = await fetch(`/api/audit-logs/stats?days=${period}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` },
      });
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin">
          <Activity className="w-8 h-8 text-blue-500" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <AlertTriangle className="w-5 h-5 text-red-600 mb-2" />
        <p className="text-red-700">Error cargando estadísticas de auditoría</p>
      </div>
    );
  }

  if (!stats) {
    return <div className="text-gray-500">Sin datos disponibles</div>;
  }

  // Preparar datos para gráficos
  const actionData = Object.entries(stats.actionsByType).map(([action, count]) => ({
    name: action,
    value: count,
  }));

  const userData = stats.topUsers.slice(0, 5).map((item) => ({
    name: item.userId,
    acciones: item.count,
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">📊 Dashboard de Auditoría</h1>
        <select
          value={period}
          onChange={(e) => setPeriod(parseInt(e.target.value))}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value={1}>Último día</option>
          <option value={7}>Últimos 7 días</option>
          <option value={30}>Últimos 30 días</option>
        </select>
      </div>

      {/* Métricasprincipales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Acciones Totales</p>
              <p className="text-3xl font-bold">{stats.totalActions}</p>
            </div>
            <Activity className="w-10 h-10 text-blue-500 opacity-20" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Tasa de Éxito</p>
              <p className="text-3xl font-bold">{stats.successRate}</p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-500 opacity-20" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Errores</p>
              <p className="text-3xl font-bold text-red-600">{stats.failureCount}</p>
            </div>
            <AlertTriangle className="w-10 h-10 text-red-500 opacity-20" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Periodo</p>
              <p className="text-3xl font-bold">{period}d</p>
            </div>
            <Clock className="w-10 h-10 text-gray-500 opacity-20" />
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Acciones por tipo */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow">
          <h2 className="text-lg font-semibold mb-4">Distribución de Acciones</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={actionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {actionData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Usuarios más activos */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow">
          <h2 className="text-lg font-semibold mb-4">Top 5 Usuarios Activos</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="acciones" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Errores recientes */}
      {stats.recentErrors.length > 0 && (
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow">
          <h2 className="text-lg font-semibold mb-4">Errores Recientes</h2>
          <div className="space-y-3">
            {stats.recentErrors.slice(0, 5).map((error) => (
              <div key={error.id} className="flex items-start space-x-3 pb-3 border-b last:border-b-0">
                <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{error.action}</p>
                  <p className="text-sm text-gray-600 truncate">{error.error}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(error.timestamp).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
