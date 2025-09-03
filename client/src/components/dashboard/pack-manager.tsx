import { motion } from "framer-motion";
import { DivineCard } from "@/components/ui/divine-card";
import { DivineButton } from "@/components/ui/divine-button";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Boxes, Download, Share, Plus, Rocket, Settings, HelpCircle } from "lucide-react";

interface PackConfig {
  id: string;
  name: string;
  market: string;
  status: string;
  outputSize?: number;
  createdAt: string;
}

export default function PackManager() {
  const { data: packs = [], isLoading } = useQuery({
    queryKey: ['/api/packs'],
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '0 B';
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'processing':
        return 'bg-primary/20 text-primary border-primary/30';
      case 'failed':
        return 'bg-destructive/20 text-destructive border-destructive/30';
      default:
        return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  const recentPacks = packs.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Recent Packs */}
      <DivineCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-display font-bold text-accent">
            <Boxes className="inline mr-2 w-5 h-5" />
            PACKS RÉCENTS
          </h3>
          <DivineButton variant="secondary" size="sm" data-testid="button-open-folder">
            <Download className="w-4 h-4 mr-2" />
            Dossier
          </DivineButton>
        </div>

        <div className="space-y-3">
          {isLoading ? (
            [...Array(3)].map((_, i) => (
              <div key={i} className="p-3 bg-muted/10 rounded-lg animate-pulse">
                <div className="h-12 bg-muted/20 rounded"></div>
              </div>
            ))
          ) : recentPacks.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Boxes className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Aucun pack généré</p>
            </div>
          ) : (
            recentPacks.map((pack: PackConfig, index: number) => (
              <motion.div
                key={pack.id}
                className="flex items-center justify-between p-3 bg-muted/10 rounded-lg hover:bg-muted/20 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                data-testid={`pack-${pack.id}`}
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center mr-3">
                    <Boxes className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm" data-testid={`pack-name-${pack.id}`}>
                      {pack.name}
                    </h5>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <span>{formatFileSize(pack.outputSize)}</span>
                      <span>•</span>
                      <span>{pack.market}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className={getStatusColor(pack.status)}>
                    {pack.status === 'completed' && 'TERMINÉ'}
                    {pack.status === 'processing' && 'EN COURS'}
                    {pack.status === 'failed' && 'ÉCHOUÉ'}
                  </Badge>
                  {pack.status === 'completed' && (
                    <>
                      <button 
                        className="w-8 h-8 bg-primary/20 text-primary rounded hover:bg-primary hover:text-white transition-colors"
                        data-testid={`button-download-${pack.id}`}
                      >
                        <Download className="w-3 h-3" />
                      </button>
                      <button 
                        className="w-8 h-8 bg-secondary/20 text-secondary rounded hover:bg-secondary hover:text-white transition-colors"
                        data-testid={`button-share-${pack.id}`}
                      >
                        <Share className="w-3 h-3" />
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>

        <DivineButton 
          variant="secondary" 
          className="w-full mt-4"
          data-testid="button-new-pack"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nouveau Pack
        </DivineButton>
      </DivineCard>

      {/* Quick Actions */}
      <DivineCard className="p-6">
        <h3 className="text-xl font-display font-bold text-accent mb-4">
          <Rocket className="inline mr-2 w-5 h-5" />
          ACTIONS RAPIDES
        </h3>

        <div className="space-y-3">
          <DivineButton 
            variant="secondary" 
            className="w-full p-3 justify-start hover:scale-102 transition-transform"
            data-testid="button-auto-generate"
          >
            <div className="flex items-center">
              <Rocket className="w-5 h-5 text-primary mr-3" />
              <div className="text-left">
                <h5 className="font-semibold text-sm">Auto-Generate Pack</h5>
                <p className="text-xs text-muted-foreground">IA complète automatique</p>
              </div>
            </div>
          </DivineButton>

          <DivineButton 
            variant="secondary" 
            className="w-full p-3 justify-start hover:scale-102 transition-transform"
            data-testid="button-optimize-performance"
          >
            <div className="flex items-center">
              <Settings className="w-5 h-5 text-secondary mr-3" />
              <div className="text-left">
                <h5 className="font-semibold text-sm">Optimiser Performance</h5>
                <p className="text-xs text-muted-foreground">Analyse système avancée</p>
              </div>
            </div>
          </DivineButton>

          <DivineButton 
            variant="secondary" 
            className="w-full p-3 justify-start hover:scale-102 transition-transform"
            data-testid="button-export-last"
          >
            <div className="flex items-center">
              <Download className="w-5 h-5 text-accent mr-3" />
              <div className="text-left">
                <h5 className="font-semibold text-sm">Export Dernier Pack</h5>
                <p className="text-xs text-muted-foreground">Pack prêt à vendre</p>
              </div>
            </div>
          </DivineButton>
        </div>
      </DivineCard>
    </div>
  );
}
