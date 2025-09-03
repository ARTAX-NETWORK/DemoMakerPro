import { useState } from "react";
import { motion } from "framer-motion";
import { DivineCard } from "@/components/ui/divine-card";
import { DivineButton } from "@/components/ui/divine-button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Atom, Upload, Target, Rocket, BarChart3 } from "lucide-react";

interface AnalysisResult {
  quantum: {
    complexity: number;
    aiScore: number;
    potential: string;
    recommendedMarkets: string[];
    optimizations: string[];
    estimatedRevenue: { min: number; max: number };
  };
  visual: {
    dominantColors: string[];
    animationType: string;
    visualComplexity: number;
    performanceScore: number;
    mobileCompatibility: number;
  };
  optimizations: Array<{
    type: string;
    priority: string;
    description: string;
    implementation: string;
  }>;
}

export default function QuantumAnalyzer() {
  const [code, setCode] = useState("");
  const [cssCode, setCssCode] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const analyzeMutation = useMutation({
    mutationFn: async (data: { code: string; cssCode?: string }) => {
      const response = await apiRequest("POST", "/api/effects/analyze", data);
      return response.json();
    },
    onSuccess: (data) => {
      setAnalysis(data);
    }
  });

  const handleAnalyze = () => {
    if (!code.trim()) return;
    analyzeMutation.mutate({ code, cssCode });
  };

  return (
    <DivineCard className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-display font-bold text-primary">
          <Atom className="inline mr-3 w-6 h-6" />
          ANALYSEUR QUANTIQUE D'EFFETS
        </h2>
        <DivineButton 
          onClick={handleAnalyze}
          disabled={!code.trim() || analyzeMutation.isPending}
          data-testid="button-analyze-effect"
        >
          <Upload className="w-4 h-4 mr-2" />
          {analyzeMutation.isPending ? "Analyse..." : "Analyser Effet"}
        </DivineButton>
      </div>

      {/* Code Input Area */}
      <div className="mb-6">
        <div className="bg-cosmic/50 border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-muted-foreground font-mono">effect-loader.js</span>
            <div className="flex space-x-2">
              <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
                JavaScript
              </Badge>
              <Badge variant="outline" className="bg-secondary/20 text-secondary border-secondary/30">
                CSS3
              </Badge>
            </div>
          </div>
          <Textarea
            placeholder="// Collez votre code d'effet JavaScript ici..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="min-h-32 font-mono bg-background/50"
            data-testid="textarea-javascript-code"
          />
          {cssCode !== undefined && (
            <Textarea
              placeholder="/* CSS optionnel */\n.effect-container {\n  /* styles */\n}"
              value={cssCode}
              onChange={(e) => setCssCode(e.target.value)}
              className="mt-3 min-h-24 font-mono bg-background/50"
              data-testid="textarea-css-code"
            />
          )}
        </div>
      </div>

      {/* Analysis Results */}
      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-muted/30 p-4 rounded-lg border border-primary/30">
              <h4 className="font-semibold text-primary mb-2">
                <BarChart3 className="inline w-4 h-4 mr-2" />
                Complexité
              </h4>
              <div className="text-2xl font-bold mb-1" data-testid="text-complexity-score">
                {analysis.quantum.complexity.toFixed(1)}/10
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full" 
                  style={{ width: `${(analysis.quantum.complexity / 10) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-muted/30 p-4 rounded-lg border border-secondary/30">
              <h4 className="font-semibold text-secondary mb-2">
                <Target className="inline w-4 h-4 mr-2" />
                Score IA
              </h4>
              <div className="text-2xl font-bold mb-1" data-testid="text-ai-score">
                {analysis.quantum.aiScore}%
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-secondary to-primary h-2 rounded-full" 
                  style={{ width: `${analysis.quantum.aiScore}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-muted/30 p-4 rounded-lg border border-accent/30">
              <h4 className="font-semibold text-accent mb-2">
                <Rocket className="inline w-4 h-4 mr-2" />
                Potentiel
              </h4>
              <div className="text-2xl font-bold mb-1" data-testid="text-potential">
                {analysis.quantum.potential}
              </div>
              <div className="flex items-center mt-1">
                <span className="text-sm text-muted-foreground">
                  {analysis.quantum.potential === 'S+' || analysis.quantum.potential === 'A+' 
                    ? 'Ultra Premium' 
                    : 'Premium'}
                </span>
              </div>
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="bg-gradient-to-r from-secondary/10 to-primary/10 border border-secondary/30 rounded-lg p-4">
            <h4 className="font-semibold text-secondary mb-3">
              <Atom className="inline w-4 h-4 mr-2" />
              Recommandations IA Locale
            </h4>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>
                <span>Marchés recommandés: {analysis.quantum.recommendedMarkets.join(', ')}</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-accent rounded-full mr-2"></div>
                <span>Type d'animation: {analysis.visual.animationType}</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                <span>
                  Projection de revenus: €{analysis.quantum.estimatedRevenue.min}-€{analysis.quantum.estimatedRevenue.max}/mois
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </DivineCard>
  );
}
