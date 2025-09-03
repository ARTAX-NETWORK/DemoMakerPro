import { motion } from "framer-motion";
import { DivineCard } from "@/components/ui/divine-card";
import { DivineButton } from "@/components/ui/divine-button";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Brain, TrendingUp, TrendingDown, Minus, Sparkles } from "lucide-react";

interface MarketInsight {
  id: string;
  marketName: string;
  trend: 'up' | 'down' | 'stable';
  popularity: number;
  demandLevel: string;
  avgRevenue: number;
}

export default function MarketIntelligence() {
  const { data: insights = [], isLoading } = useQuery({
    queryKey: ['/api/market/insights'],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-emerald-400" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-destructive" />;
      default:
        return <Minus className="w-4 h-4 text-accent" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-emerald-400';
      case 'down':
        return 'text-destructive';
      default:
        return 'text-accent';
    }
  };

  const getMarketGradient = (marketName: string) => {
    if (marketName.includes('Gaming')) return 'from-purple-500/10 to-cyan-500/10 border-purple-500/30';
    if (marketName.includes('Business')) return 'from-primary/10 to-secondary/10 border-primary/30';
    if (marketName.includes('Luxury')) return 'from-accent/10 to-yellow-500/10 border-accent/30';
    if (marketName.includes('Medical')) return 'from-emerald-500/10 to-green-500/10 border-emerald-500/30';
    if (marketName.includes('Tech')) return 'from-cyan-500/10 to-purple-500/10 border-cyan-500/30';
    return 'from-muted/10 to-muted/20 border-muted/30';
  };

  return (
    <DivineCard className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-display font-bold text-accent">
          <Brain className="inline mr-3 w-6 h-6" />
          IA SUPRÊME MULTI-MARCHÉS
        </h2>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-muted/20 rounded-lg p-4 animate-pulse">
              <div className="h-20 bg-muted/20 rounded"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {insights.map((market: MarketInsight, index: number) => (
            <motion.div
              key={market.id}
              className={`bg-gradient-to-br ${getMarketGradient(market.marketName)} border rounded-lg p-4 hover:scale-105 transition-transform cursor-pointer`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              data-testid={`market-${market.marketName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-foreground" data-testid={`market-name-${market.id}`}>
                  {market.marketName}
                </h4>
                <div className="flex items-center">
                  {getTrendIcon(market.trend)}
                  <span className={`text-xs ml-1 ${getTrendColor(market.trend)}`}>
                    {market.trend === 'up' && '+12%'}
                    {market.trend === 'down' && '-3%'}
                    {market.trend === 'stable' && '0%'}
                  </span>
                </div>
              </div>
              
              <div className="text-sm text-muted-foreground mb-3">
                Niveau de demande: {market.demandLevel}
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">Popularité</span>
                <div className="flex items-center">
                  <div className="w-16 bg-muted rounded-full h-1 mr-2">
                    <motion.div 
                      className="bg-gradient-to-r from-primary to-accent h-1 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${market.popularity}%` }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                    ></motion.div>
                  </div>
                  <span className="text-xs text-accent" data-testid={`market-popularity-${market.id}`}>
                    {market.popularity}%
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Rev. moyen</span>
                <span className="text-xs font-semibold text-emerald-400" data-testid={`market-revenue-${market.id}`}>
                  €{market.avgRevenue.toLocaleString()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Generate Variations Button */}
      <motion.div 
        className="mt-6 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <DivineButton 
          size="lg" 
          className="px-8 py-3 text-lg animate-pulse-glow"
          data-testid="button-generate-variations"
        >
          <Sparkles className="w-5 h-5 mr-3" />
          GÉNÉRER VARIATIONS IA
        </DivineButton>
      </motion.div>
    </DivineCard>
  );
}
