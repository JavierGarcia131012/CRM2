import { logger } from '../utils/logger.js';

export interface PerformanceMetric {
  name: string;
  duration: number; // en ms
  timestamp: Date;
  success: boolean;
  userId?: string;
  organizationId?: string;
}

/**
 * Servicio para monitorear performance de operaciones críticas
 */
export class PerformanceMonitor {
  private static metrics: PerformanceMetric[] = [];
  private static thresholds = {
    queryExecution: 1000, // 1s
    controllerAction: 2000, // 2s
    serviceOperation: 3000, // 3s
  };

  /**
   * Registrar métrica de performance
   */
  static recordMetric(metric: PerformanceMetric) {
    this.metrics.push(metric);

    // Loguear si excede threshold
    const threshold = this.thresholds[metric.name as keyof typeof this.thresholds] || 5000;
    if (metric.duration > threshold) {
      logger.warn('Slow operation detected', {
        name: metric.name,
        duration: metric.duration,
        threshold,
        success: metric.success,
      });
    }

    // Mantener últimas 1000 métricas en memoria
    if (this.metrics.length > 1000) {
      this.metrics = this.metrics.slice(-500);
    }
  }

  /**
   * Medir una operación async
   */
  static async measure<T>(
    name: string,
    operation: () => Promise<T>,
    context?: { userId?: string; organizationId?: string }
  ): Promise<T> {
    const startTime = Date.now();
    try {
      const result = await operation();
      const duration = Date.now() - startTime;
      this.recordMetric({
        name,
        duration,
        timestamp: new Date(),
        success: true,
        ...context,
      });
      return result;
    } catch (error) {
      const duration = Date.now() - startTime;
      this.recordMetric({
        name,
        duration,
        timestamp: new Date(),
        success: false,
        ...context,
      });
      throw error;
    }
  }

  /**
   * Obtener estadísticas de performance
   */
  static getStats(name?: string) {
    const filtered = name ? this.metrics.filter((m) => m.name === name) : this.metrics;
    if (filtered.length === 0) return null;

    const durations = filtered.map((m) => m.duration);
    const successful = filtered.filter((m) => m.success).length;

    return {
      count: filtered.length,
      successRate: `${((successful / filtered.length) * 100).toFixed(2)}%`,
      avgDuration: `${(durations.reduce((a, b) => a + b, 0) / durations.length).toFixed(2)}ms`,
      minDuration: `${Math.min(...durations)}ms`,
      maxDuration: `${Math.max(...durations)}ms`,
      p95Duration: `${this.percentile(durations, 95).toFixed(2)}ms`,
      p99Duration: `${this.percentile(durations, 99).toFixed(2)}ms`,
    };
  }

  /**
   * Calcular percentil
   */
  private static percentile(arr: number[], p: number): number {
    const sorted = arr.sort((a, b) => a - b);
    const index = Math.ceil((p / 100) * sorted.length) - 1;
    return sorted[index];
  }

  /**
   * Limpiar métricas
   */
  static clear() {
    this.metrics = [];
  }
}
