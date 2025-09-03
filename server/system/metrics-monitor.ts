import os from 'os';
import { storage } from '../storage';
import type { SystemMetrics } from '@shared/schema';

export interface DetailedMetrics extends SystemMetrics {
  cpuCores: number;
  totalMemory: number;
  freeMemory: number;
  platform: string;
  uptime: number;
  loadAverage: number[];
}

export interface PerformanceAlert {
  type: 'cpu' | 'memory' | 'temperature' | 'disk';
  level: 'warning' | 'critical';
  message: string;
  value: number;
  threshold: number;
  timestamp: Date;
}

export class MetricsMonitor {
  private isRunning = false;
  private monitoringInterval: NodeJS.Timeout | null = null;
  private alerts: PerformanceAlert[] = [];
  private readonly MONITORING_INTERVAL = 2000; // 2 seconds
  
  // Performance thresholds
  private readonly THRESHOLDS = {
    cpu: { warning: 80, critical: 95 },
    memory: { warning: 85, critical: 95 },
    temperature: { warning: 75, critical: 85 },
    disk: { warning: 90, critical: 98 }
  };

  async startMonitoring(): Promise<void> {
    if (this.isRunning) return;
    
    console.log('Starting system metrics monitoring...');
    this.isRunning = true;
    
    // Initial metrics capture
    await this.captureMetrics();
    
    // Start continuous monitoring
    this.monitoringInterval = setInterval(async () => {
      try {
        await this.captureMetrics();
      } catch (error) {
        console.error('Metrics capture error:', error);
      }
    }, this.MONITORING_INTERVAL);
    
    console.log('System metrics monitoring started');
  }

  stopMonitoring(): void {
    if (!this.isRunning) return;
    
    if (this.monitoringInterval) {
      clearInterval(this.monitoringInterval);
      this.monitoringInterval = null;
    }
    
    this.isRunning = false;
    console.log('System metrics monitoring stopped');
  }

  private async captureMetrics(): Promise<void> {
    const cpuUsage = await this.getCpuUsage();
    const memoryUsage = this.getMemoryUsage();
    const gpuUsage = await this.getGpuUsage();
    const temperature = await this.getSystemTemperature();
    
    const metrics: SystemMetrics = {
      id: '', // Will be set by storage
      cpu: cpuUsage,
      gpu: gpuUsage,
      memory: memoryUsage,
      temperature: temperature,
      timestamp: new Date()
    };
    
    // Store metrics
    await storage.recordSystemMetrics(metrics);
    
    // Check for alerts
    this.checkThresholds(metrics);
  }

  private async getCpuUsage(): Promise<number> {
    return new Promise((resolve) => {
      const startMeasure = this.cpuAverage();
      
      setTimeout(() => {
        const endMeasure = this.cpuAverage();
        const idleDifference = endMeasure.idle - startMeasure.idle;
        const totalDifference = endMeasure.total - startMeasure.total;
        const cpuPercentage = 100 - ~~(100 * idleDifference / totalDifference);
        
        resolve(Math.max(0, Math.min(100, cpuPercentage)));
      }, 100);
    });
  }

  private cpuAverage(): { idle: number; total: number } {
    const cpus = os.cpus();
    let user = 0, nice = 0, sys = 0, idle = 0, irq = 0;
    
    for (const cpu of cpus) {
      user += cpu.times.user;
      nice += cpu.times.nice;
      sys += cpu.times.sys;
      idle += cpu.times.idle;
      irq += cpu.times.irq;
    }
    
    const total = user + nice + sys + idle + irq;
    return { idle, total };
  }

  private getMemoryUsage(): number {
    const totalMemory = os.totalmem();
    const freeMemory = os.freemem();
    const usedMemory = totalMemory - freeMemory;
    return Math.round((usedMemory / totalMemory) * 100);
  }

  private async getGpuUsage(): Promise<number> {
    // Simulate GPU usage detection
    // In real implementation, use nvidia-ml-py, nvidia-smi, or similar
    const baseUsage = 60;
    const variance = Math.random() * 30 - 15; // ±15%
    return Math.max(0, Math.min(100, baseUsage + variance));
  }

  private async getSystemTemperature(): Promise<number> {
    // Simulate temperature monitoring
    // In real implementation, read from /sys/class/thermal/ on Linux
    // or use platform-specific APIs
    const baseTemp = 45;
    const variance = Math.random() * 20 - 10; // ±10°C
    return Math.max(30, Math.min(90, baseTemp + variance));
  }

  private checkThresholds(metrics: SystemMetrics): void {
    const checks = [
      { type: 'cpu' as const, value: metrics.cpu },
      { type: 'memory' as const, value: metrics.memory },
      { type: 'temperature' as const, value: metrics.temperature }
    ];

    for (const check of checks) {
      const thresholds = this.THRESHOLDS[check.type];
      
      if (check.value >= thresholds.critical) {
        this.addAlert({
          type: check.type,
          level: 'critical',
          message: `${check.type.toUpperCase()} usage critically high: ${check.value}%`,
          value: check.value,
          threshold: thresholds.critical,
          timestamp: new Date()
        });
      } else if (check.value >= thresholds.warning) {
        this.addAlert({
          type: check.type,
          level: 'warning',
          message: `${check.type.toUpperCase()} usage high: ${check.value}%`,
          value: check.value,
          threshold: thresholds.warning,
          timestamp: new Date()
        });
      }
    }
  }

  private addAlert(alert: PerformanceAlert): void {
    // Avoid duplicate alerts within 5 minutes
    const recentAlert = this.alerts.find(a => 
      a.type === alert.type && 
      a.level === alert.level &&
      (Date.now() - a.timestamp.getTime()) < 5 * 60 * 1000
    );
    
    if (!recentAlert) {
      this.alerts.push(alert);
      console.warn(`PERFORMANCE ALERT: ${alert.message}`);
      
      // Keep only last 50 alerts
      if (this.alerts.length > 50) {
        this.alerts.shift();
      }
    }
  }

  async getDetailedMetrics(): Promise<DetailedMetrics | null> {
    const latest = await storage.getLatestSystemMetrics();
    if (!latest) return null;
    
    return {
      ...latest,
      cpuCores: os.cpus().length,
      totalMemory: os.totalmem(),
      freeMemory: os.freemem(),
      platform: os.platform(),
      uptime: os.uptime(),
      loadAverage: os.loadavg()
    };
  }

  async getMetricsHistory(minutes: number = 60): Promise<SystemMetrics[]> {
    const limit = Math.ceil(minutes * 60 / (this.MONITORING_INTERVAL / 1000));
    return await storage.getSystemMetricsHistory(limit);
  }

  getActiveAlerts(): PerformanceAlert[] {
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    return this.alerts.filter(alert => alert.timestamp.getTime() > fiveMinutesAgo);
  }

  getAllAlerts(): PerformanceAlert[] {
    return [...this.alerts];
  }

  clearAlerts(): void {
    this.alerts = [];
  }

  getSystemInfo(): {
    platform: string;
    architecture: string;
    cpuModel: string;
    cpuCores: number;
    totalMemory: string;
    nodeVersion: string;
    uptime: string;
  } {
    const cpus = os.cpus();
    const totalMemoryGB = Math.round(os.totalmem() / (1024 * 1024 * 1024));
    const uptimeHours = Math.round(os.uptime() / 3600);
    
    return {
      platform: os.platform(),
      architecture: os.arch(),
      cpuModel: cpus[0]?.model || 'Unknown',
      cpuCores: cpus.length,
      totalMemory: `${totalMemoryGB} GB`,
      nodeVersion: process.version,
      uptime: `${uptimeHours} hours`
    };
  }

  isMonitoring(): boolean {
    return this.isRunning;
  }

  async optimizePerformance(): Promise<string[]> {
    const metrics = await this.getDetailedMetrics();
    if (!metrics) return [];

    const optimizations: string[] = [];
    
    // CPU optimizations
    if (metrics.cpu > 80) {
      optimizations.push('Réduire la complexité des animations');
      optimizations.push('Utiliser Web Workers pour les calculs intensifs');
      optimizations.push('Optimiser les boucles de rendu');
    }
    
    // Memory optimizations
    if (metrics.memory > 85) {
      optimizations.push('Nettoyer les références inutilisées');
      optimizations.push('Réduire la résolution des previews');
      optimizations.push('Implémenter la pagination des données');
    }
    
    // Temperature optimizations
    if (metrics.temperature > 75) {
      optimizations.push('Réduire la fréquence de rendu');
      optimizations.push('Activer le mode économie d\'énergie');
      optimizations.push('Limiter les rendus parallèles');
    }
    
    return optimizations;
  }
}

export const metricsMonitor = new MetricsMonitor();

// Auto-start monitoring when module is loaded
metricsMonitor.startMonitoring().catch(console.error);
