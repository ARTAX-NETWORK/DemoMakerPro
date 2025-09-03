import { motion } from "framer-motion";
import SystemMetrics from "@/components/dashboard/system-metrics";
import QuantumAnalyzer from "@/components/dashboard/quantum-analyzer";
import RenderingPipeline from "@/components/dashboard/rendering-pipeline";
import MarketIntelligence from "@/components/dashboard/market-intelligence";
import PreviewEngine from "@/components/dashboard/preview-engine";
import PackManager from "@/components/dashboard/pack-manager";
import { DivineButton } from "@/components/ui/divine-button";
import { Activity, Atom, Zap } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 quantum-grid opacity-20"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
        {/* Floating cosmic particles */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-secondary/10 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-primary/10 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-accent/10 rounded-full filter blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main Application */}
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="p-6 border-b border-border/30">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Atom className="w-6 h-6 text-white" />
              </div>
              <div>
                <motion.h1 
                  className="text-3xl font-display font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent neon-text"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  DEMOMAKER PRO 2.0
                </motion.h1>
                <motion.p 
                  className="text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  Centre de Contrôle Quantique
                </motion.p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="glass-card px-4 py-2 rounded-lg">
                <span className="text-sm text-muted-foreground">Version</span>
                <span className="ml-2 text-accent font-bold">2.0.ULTIMATE</span>
              </div>
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse-glow"></div>
              <span className="text-sm text-emerald-400">SYSTÈME ACTIF</span>
            </div>
          </div>
        </header>

        {/* Main Dashboard */}
        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* System Metrics */}
            <SystemMetrics />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-8">
              {/* Left Column: Effect Analyzer and Rendering */}
              <div className="xl:col-span-2 space-y-6">
                <QuantumAnalyzer />
                <RenderingPipeline />
                <MarketIntelligence />
              </div>

              {/* Right Column: Preview & Controls */}
              <div className="space-y-6">
                <PreviewEngine />
                <PackManager />
              </div>
            </div>

            {/* Global Control Bar */}
            <motion.div 
              className="mt-8 glass-card p-6 rounded-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <DivineButton 
                    size="lg" 
                    className="h-16 px-8 text-lg animate-pulse-glow"
                    data-testid="button-auto-generate"
                  >
                    <Zap className="w-5 h-5 mr-2" />
                    LANCER GÉNÉRATION AUTOMATIQUE
                  </DivineButton>
                  
                  <DivineButton 
                    variant="secondary" 
                    size="lg" 
                    className="h-16 px-6"
                    data-testid="button-pause-system"
                  >
                    <Activity className="w-5 h-5 mr-2" />
                    Pause Système
                  </DivineButton>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-sm">
                    <span className="text-muted-foreground mr-2">Mode:</span>
                    <select 
                      className="bg-muted border border-border rounded px-3 py-2 text-foreground"
                      data-testid="select-performance-mode"
                    >
                      <option>Ultra Performance</option>
                      <option>Équilibré</option>
                      <option>Économie</option>
                    </select>
                  </div>
                  
                  <DivineButton 
                    variant="destructive" 
                    size="lg"
                    className="h-12 px-4"
                    data-testid="button-shutdown"
                  >
                    <Activity className="w-4 h-4 mr-2" />
                    Arrêt Sécurisé
                  </DivineButton>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
