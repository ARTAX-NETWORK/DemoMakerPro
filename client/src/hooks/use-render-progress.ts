import { useQuery } from "@tanstack/react-query";

export interface RenderJob {
  id: string;
  effectId: string | null;
  name: string;
  status: 'pending' | 'rendering' | 'completed' | 'failed';
  progress: number | null;
  quality: '8K' | '4K' | 'HD' | 'Mobile';
  outputPath: string | null;
  createdAt: string;
  completedAt: string | null;
}

export function useRenderProgress() {
  return useQuery({
    queryKey: ['/api/render/jobs'],
    refetchInterval: 1000, // Update every second for real-time progress
    staleTime: 500, // Consider data stale after 500ms
  });
}

export function useRenderJob(id: string) {
  return useQuery({
    queryKey: ['/api/render/jobs', id],
    refetchInterval: 1000,
    enabled: !!id,
  });
}

export function useActiveRenderJobs() {
  return useQuery({
    queryKey: ['/api/render/jobs'],
    select: (data: RenderJob[]) => data.filter(job => 
      job.status === 'rendering' || job.status === 'pending'
    ),
    refetchInterval: 1000,
  });
}

export function useCompletedRenderJobs() {
  return useQuery({
    queryKey: ['/api/render/jobs'],
    select: (data: RenderJob[]) => data.filter(job => 
      job.status === 'completed'
    ),
    refetchInterval: 5000, // Less frequent updates for completed jobs
  });
}
