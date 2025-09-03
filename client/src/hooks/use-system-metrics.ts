import { useQuery } from "@tanstack/react-query";

export interface SystemMetrics {
  id: string;
  cpu: number;
  gpu: number;
  memory: number;
  temperature: number;
  timestamp: string;
  cpuCores?: number;
  totalMemory?: number;
  freeMemory?: number;
  platform?: string;
  uptime?: number;
  loadAverage?: number[];
}

export function useSystemMetrics() {
  return useQuery({
    queryKey: ['/api/metrics/current'],
    refetchInterval: 2000, // Update every 2 seconds
    staleTime: 1000, // Consider data stale after 1 second
  });
}

export function useSystemMetricsHistory(minutes: number = 60) {
  return useQuery({
    queryKey: ['/api/metrics/history', { minutes }],
    refetchInterval: 10000, // Update every 10 seconds
  });
}

export function useSystemAlerts() {
  return useQuery({
    queryKey: ['/api/metrics/alerts'],
    refetchInterval: 5000, // Check for alerts every 5 seconds
  });
}

export function useSystemInfo() {
  return useQuery({
    queryKey: ['/api/system/info'],
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });
}

export function useOptimizationSuggestions() {
  return useQuery({
    queryKey: ['/api/system/optimize'],
    refetchInterval: 30000, // Update every 30 seconds
  });
}
