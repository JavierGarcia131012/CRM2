import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface BarChartProps {
  title: string;
  data: { label: string; value: number; color?: string }[];
  height?: number;
  showValues?: boolean;
}

export const BarChart: React.FC<BarChartProps> = ({
  title,
  data,
  height = 300,
  showValues = true,
}) => {
  const maxValue = Math.max(...data.map((d) => d.value));
  const chartHeight = height - 60;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div style={{ height: `${chartHeight}px` }} className="flex items-end justify-between gap-2 px-2">
        {data.map((item, idx) => {
          const percentage = (item.value / maxValue) * 100;
          return (
            <div key={idx} className="flex flex-col items-center flex-1 gap-2">
              <div className="relative w-full h-full bg-gray-100 rounded-t-lg overflow-hidden flex items-end justify-center">
                <div
                  style={{
                    height: `${percentage}%`,
                    backgroundColor: item.color || '#3b82f6',
                  }}
                  className="w-full transition-all duration-300 hover:opacity-80"
                />
                {showValues && (
                  <span className="absolute top-1 text-xs font-semibold text-gray-700">{item.value}</span>
                )}
              </div>
              <span className="text-xs text-gray-600 text-center truncate w-full">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface PieChartProps {
  title: string;
  data: { label: string; value: number; color?: string }[];
  showLegend?: boolean;
}

export const PieChart: React.FC<PieChartProps> = ({
  title,
  data,
  showLegend = true,
}) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;
  const slices = data.map((item, idx) => {
    const percentage = (item.value / total) * 100;
    const sliceAngle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = 100 + 80 * Math.cos(startRad);
    const y1 = 100 + 80 * Math.sin(startRad);
    const x2 = 100 + 80 * Math.cos(endRad);
    const y2 = 100 + 80 * Math.sin(endRad);

    const largeArc = sliceAngle > 180 ? 1 : 0;

    const pathData = [
      `M 100 100`,
      `L ${x1} ${y1}`,
      `A 80 80 0 ${largeArc} 1 ${x2} ${y2}`,
      `Z`,
    ].join(' ');

    currentAngle = endAngle;

    return {
      path: pathData,
      color: item.color || `hsl(${(idx * 360) / data.length}, 70%, 50%)`,
      percentage: percentage.toFixed(1),
      ...item,
    };
  });

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="flex flex-col items-center gap-6">
        <svg width="250" height="250" viewBox="0 0 200 200">
          {slices.map((slice, idx) => (
            <g key={idx}>
              <path d={slice.path} fill={slice.color} className="hover:opacity-80 cursor-pointer transition-opacity" />
            </g>
          ))}
        </svg>
        {showLegend && (
          <div className="grid grid-cols-2 gap-3 w-full">
            {slices.map((slice, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="text-xs text-gray-700">
                  {slice.label} ({slice.percentage}%)
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface LineChartDataPoint {
  label: string;
  value: number;
}

interface LineChartProps {
  title: string;
  data: LineChartDataPoint[];
  height?: number;
  color?: string;
}

export const LineChart: React.FC<LineChartProps> = ({
  title,
  data,
  height = 300,
  color = '#3b82f6',
}) => {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 h-full flex items-center justify-center">
        <p className="text-gray-500">No hay datos disponibles</p>
      </div>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.value));
  const minValue = Math.min(...data.map((d) => d.value));
  const range = maxValue - minValue || 1;

  const chartWidth = Math.max(400, data.length * 50);
  const chartHeight = height - 60;
  const padding = 40;

  const points = data.map((item, idx) => {
    const x = padding + (idx / (data.length - 1 || 1)) * (chartWidth - 2 * padding);
    const y = chartHeight - padding + ((minValue - item.value) / range) * (chartHeight - 2 * padding);
    return { x, y, ...item };
  });

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <svg width={chartWidth} height={height} className="mx-auto">
          {/* Grid */}
          {[0, 25, 50, 75, 100].map((pct) => (
            <line
              key={`grid-${pct}`}
              x1={padding}
              y1={chartHeight - padding - (pct / 100) * (chartHeight - 2 * padding)}
              x2={chartWidth - padding}
              y2={chartHeight - padding - (pct / 100) * (chartHeight - 2 * padding)}
              stroke="#e5e7eb"
              strokeDasharray="4"
            />
          ))}

          {/* Line */}
          <path d={pathD} stroke={color} strokeWidth="2" fill="none" />

          {/* Area */}
          <path
            d={`${pathD} L ${points[points.length - 1].x} ${chartHeight - padding} L ${points[0].x} ${
              chartHeight - padding
            } Z`}
            fill={color}
            opacity="0.1"
          />

          {/* Points */}
          {points.map((p, idx) => (
            <circle key={`point-${idx}`} cx={p.x} cy={p.y} r="4" fill={color} className="hover:r-6 cursor-pointer" />
          ))}

          {/* Labels */}
          {points.map((p, idx) => (
            <text
              key={`label-${idx}`}
              x={p.x}
              y={chartHeight - padding + 20}
              textAnchor="middle"
              fontSize="12"
              fill="#666"
              className="truncate"
            >
              {p.label}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
};

interface KPIWidgetProps {
  title: string;
  value: string | number;
  target?: string | number;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  unit?: string;
  description?: string;
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple';
}

export const KPIWidget: React.FC<KPIWidgetProps> = ({
  title,
  value,
  target,
  trend,
  trendValue,
  unit,
  description,
  color = 'blue',
}) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-700',
    green: 'bg-green-100 text-green-700',
    red: 'bg-red-100 text-red-700',
    yellow: 'bg-yellow-100 text-yellow-700',
    purple: 'bg-purple-100 text-purple-700',
  };

  const trendIcon =
    trend === 'up' ? (
      <TrendingUp className="w-4 h-4 text-green-600" />
    ) : trend === 'down' ? (
      <TrendingDown className="w-4 h-4 text-red-600" />
    ) : (
      <Minus className="w-4 h-4 text-gray-600" />
    );

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <div className="flex items-baseline gap-2 mt-2">
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            {unit && <span className="text-lg text-gray-500">{unit}</span>}
          </div>
          {target && (
            <p className="text-xs text-gray-500 mt-1">
              Meta: <span className="font-semibold">{target}</span>
            </p>
          )}
          {description && <p className="text-xs text-gray-500 mt-2">{description}</p>}
        </div>
        {trend && (
          <div className="flex items-center gap-1">
            {trendIcon}
            {trendValue && <span className="text-xs font-semibold text-gray-700">{trendValue}</span>}
          </div>
        )}
      </div>
    </div>
  );
};

interface ReportSectionProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  exportable?: boolean;
  onExport?: () => void;
}

export const ReportSection: React.FC<ReportSectionProps> = ({
  title,
  children,
  icon,
  exportable = false,
  onExport,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icon}
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        {exportable && (
          <button
            onClick={onExport}
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Exportar
          </button>
        )}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
};
