import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  change?: string | number;
  color?: 'primary' | 'success' | 'warning' | 'danger';
  trend?: 'up' | 'down';
  loading?: boolean;
}

const colorMap = {
  primary: 'stat-card-primary',
  success: 'stat-card-success',
  warning: 'stat-card-warning',
  danger: 'stat-card-danger',
};

export const StatsCard: React.FC<StatsCardProps> = ({
  icon,
  title,
  value,
  change,
  color = 'primary',
  trend,
  loading,
}) => {
  return (
    <div className={`stat-card ${colorMap[color]} animate-slideInUp`}>
      <div className="flex items-start justify-between mb-4">
        <div className="text-2xl">{icon}</div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-semibold ${
            trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {change}%
          </div>
        )}
      </div>
      <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-gray-900">
        {loading ? <div className="skeleton skeleton-text"></div> : value}
      </h3>
    </div>
  );
};

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="text-6xl mb-4 opacity-50">{icon}</div>
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-center mb-6 max-w-md">{description}</p>
      {action}
    </div>
  );
};

interface LoadingSkeletonProps {
  count?: number;
  height?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  count = 3,
  height = 'h-12',
}) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`skeleton ${height} w-full`}></div>
      ))}
    </div>
  );
};

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  action,
  breadcrumbs,
}) => {
  return (
    <div className="mb-8 animate-slideInDown">
      {breadcrumbs && (
        <div className="flex items-center gap-2 mb-4 text-sm">
          {breadcrumbs.map((item, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="text-gray-400">/</span>}
              {item.href ? (
                <a href={item.href} className="text-indigo-600 hover:text-indigo-700">
                  {item.label}
                </a>
              ) : (
                <span className="text-gray-600">{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{title}</h1>
          {description && <p className="text-gray-600 text-lg">{description}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
    </div>
  );
};

interface SectionProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({
  title,
  subtitle,
  children,
  className = '',
}) => {
  return (
    <div className={`space-y-6 ${className}`}>
      {(title || subtitle) && (
        <div>
          {title && <h2 className="text-2xl font-bold text-gray-900">{title}</h2>}
          {subtitle && <p className="text-gray-600 mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};

interface StatusBadgeProps {
  status: 'pending' | 'completed' | 'cancelled' | 'active' | 'inactive';
  label?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const statusConfig = {
    pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Pendiente' },
    completed: { bg: 'bg-green-100', text: 'text-green-800', label: 'Completado' },
    cancelled: { bg: 'bg-red-100', text: 'text-red-800', label: 'Cancelado' },
    active: { bg: 'bg-green-100', text: 'text-green-800', label: 'Activo' },
    inactive: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Inactivo' },
  };

  const config = statusConfig[status];

  return (
    <span className={`badge ${config.bg} ${config.text} border border-current/20`}>
      {label || config.label}
    </span>
  );
};

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: 'primary' | 'success' | 'warning' | 'danger';
  label?: string;
  animated?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  color = 'primary',
  label,
  animated = true,
}) => {
  const percentage = (value / max) * 100;
  const colorClasses = {
    primary: 'bg-gradient-to-r from-indigo-500 to-indigo-600',
    success: 'bg-gradient-to-r from-green-500 to-emerald-600',
    warning: 'bg-gradient-to-r from-amber-500 to-orange-600',
    danger: 'bg-gradient-to-r from-red-500 to-rose-600',
  };

  return (
    <div>
      {label && <div className="text-sm font-medium text-gray-700 mb-2">{label}</div>}
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full ${colorClasses[color]} ${animated ? 'animate-shimmer' : ''}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        ></div>
      </div>
      <div className="text-xs text-gray-600 mt-1">{Math.round(percentage)}%</div>
    </div>
  );
};

interface CardGridProps {
  children: React.ReactNode;
  columns?: number;
}

export const CardGrid: React.FC<CardGridProps> = ({ children, columns = 3 }) => {
  const colsClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }[columns];

  return <div className={`grid ${colsClass} gap-6`}>{children}</div>;
};
