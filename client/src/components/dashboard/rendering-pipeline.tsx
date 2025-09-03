import { motion } from "framer-motion";
import { DivineCard } from "@/components/ui/divine-card";
import { DivineButton } from "@/components/ui/divine-button";
import { useRenderProgress } from "@/hooks/use-render-progress";
import { Badge } from "@/components/ui/badge";
import { ServerCog, Play, Pause, CheckCircle, Clock, Loader2 } from "lucide-react";

export default function RenderingPipeline() {
  const { data: renderJobs = [], isLoading } = useRenderProgress();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case 'rendering':
        return <Loader2 className="w-4 h-4 text-primary animate-spin" />;
      case 'failed':
        return <Clock className="w-4 h-4 text-destructive" />;
      default:
        return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'from-emerald-500 to-emerald-300';
      case 'rendering':
        return 'from-primary to-accent';
      case 'failed':
        return 'from-destructive to-red-300';
      default:
        return 'from-muted-foreground to-muted';
    }
  };

  const getQualityBadgeColor = (quality: string) => {
    switch (quality) {
      case '8K':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case '4K':
        return 'bg-primary/20 text-primary border-primary/30';
      case 'HD':
        return 'bg-accent/20 text-accent border-accent/30';
      case 'Mobile':
        return 'bg-secondary/20 text-secondary border-secondary/30';
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  return (
    <DivineCard className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-display font-bold text-secondary">
          <ServerCog className="inline mr-3 w-6 h-6" />
          PIPELINE DE RENDU MILITAIRE
        </h2>
        <div className="flex space-x-3">
          <DivineButton size="sm" data-testid="button-start-batch">
            <Play className="w-4 h-4 mr-2" />
            Démarrer Batch
          </DivineButton>
          <DivineButton variant="destructive" size="sm" data-testid="button-pause-rendering">
            <Pause className="w-4 h-4 mr-2" />
            Pause
          </DivineButton>
        </div>
      </div>

      {/* Render Queue */}
      <div className="space-y-4 mb-6">
        {isLoading ? (
          [...Array(3)].map((_, i) => (
            <div key={i} className="bg-muted/20 border border-border rounded-lg p-4 animate-pulse">
              <div className="h-16 bg-muted/20 rounded"></div>
            </div>
          ))
        ) : renderJobs.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <ServerCog className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Aucun rendu en cours</p>
          </div>
        ) : (
          renderJobs.map((job, index) => (
            <motion.div
              key={job.id}
              className="bg-muted/20 border border-border rounded-lg p-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              data-testid={`render-job-${job.id}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center mr-3">
                    {getStatusIcon(job.status)}
                  </div>
                  <div>
                    <h4 className="font-semibold" data-testid={`job-name-${job.id}`}>
                      {job.name}
                    </h4>
                    <p className="text-sm text-muted-foreground" data-testid={`job-status-${job.id}`}>
                      {job.status === 'rendering' && 'Rendu en cours...'}
                      {job.status === 'completed' && 'Rendu terminé'}
                      {job.status === 'failed' && 'Échec du rendu'}
                      {job.status === 'pending' && 'En attente'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant="outline" className={getQualityBadgeColor(job.quality)}>
                    {job.quality}
                  </Badge>
                  <span className="text-sm text-muted-foreground" data-testid={`job-progress-${job.id}`}>
                    {job.progress?.toFixed(0) || 0}%
                  </span>
                  <div className="w-24 bg-muted rounded-full h-2">
                    <motion.div 
                      className={`bg-gradient-to-r ${getStatusColor(job.status)} h-2 rounded-full transition-all duration-500`}
                      initial={{ width: 0 }}
                      animate={{ width: `${job.progress || 0}%` }}
                      transition={{ duration: 0.5 }}
                    ></motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Render Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm">
          <span className="text-muted-foreground">Mode:</span>
          <select 
            className="bg-muted border border-border rounded px-3 py-1 text-foreground"
            data-testid="select-render-mode"
          >
            <option>Ultra Performance</option>
            <option>Équilibré</option>
            <option>Économie</option>
          </select>
        </div>
        
        <div className="text-sm text-muted-foreground">
          {renderJobs.filter(j => j.status === 'rendering').length} actifs • {renderJobs.filter(j => j.status === 'completed').length} terminés
        </div>
      </div>
    </DivineCard>
  );
}
