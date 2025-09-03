import { useState } from "react";
import { motion } from "framer-motion";
import { DivineCard } from "@/components/ui/divine-card";
import { Badge } from "@/components/ui/badge";
import { Eye, Play, Pause, Square, RotateCcw } from "lucide-react";

type PreviewMode = 'realtime' | '4K' | 'mobile';

export default function PreviewEngine() {
  const [mode, setMode] = useState<PreviewMode>('realtime');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const previewModes = [
    { id: 'realtime' as const, label: 'TEMPS RÉEL', color: 'primary' },
    { id: '4K' as const, label: '4K PREVIEW', color: 'secondary' },
    { id: 'mobile' as const, label: 'MOBILE', color: 'accent' },
  ];

  return (
    <DivineCard className="p-6">
      <h3 className="text-xl font-display font-bold text-primary mb-4">
        <Eye className="inline mr-2 w-5 h-5" />
        PRÉVISUALISATION QUANTIQUE
      </h3>

      {/* Preview Modes */}
      <div className="flex space-x-2 mb-4">
        {previewModes.map((previewMode) => (
          <button
            key={previewMode.id}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              mode === previewMode.id
                ? `bg-${previewMode.color} text-${previewMode.color}-foreground`
                : 'bg-muted text-muted-foreground hover:bg-primary hover:text-white'
            }`}
            onClick={() => setMode(previewMode.id)}
            data-testid={`button-preview-${previewMode.id}`}
          >
            {previewMode.label}
          </button>
        ))}
      </div>

      {/* Preview Area */}
      <div className="relative bg-cosmic rounded-lg overflow-hidden mb-4" style={{ aspectRatio: '16/9' }}>
        {/* Cosmic particle effect placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-cosmic via-primary/20 to-secondary/20"></div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <motion.div 
              className="w-16 h-16 bg-primary/30 rounded-full flex items-center justify-center mb-3 mx-auto"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Eye className="w-8 h-8 text-primary" />
            </motion.div>
            <p className="text-sm text-muted-foreground">
              {mode === 'realtime' && 'Prévisualisation temps réel active'}
              {mode === '4K' && 'Qualité 4K Ultra HD'}
              {mode === 'mobile' && 'Optimisé pour mobile'}
            </p>
          </div>
        </div>
        
        {/* Mode indicator */}
        <div className="absolute top-4 left-4">
          <Badge variant="outline" className="bg-black/30 border-primary/30 text-primary">
            {mode === 'realtime' && 'Temps réel'}
            {mode === '4K' && '4K Ultra HD'}
            {mode === 'mobile' && 'Mobile'}
          </Badge>
        </div>
        
        {/* Animated particles overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full"
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              delay: 0
            }}
          />
          <motion.div 
            className="absolute top-3/4 left-1/2 w-1 h-1 bg-accent rounded-full"
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              delay: 1
            }}
          />
          <motion.div 
            className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-secondary rounded-full"
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              delay: 2
            }}
          />
        </div>
      </div>

      {/* Preview Controls */}
      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          <button 
            className={`w-8 h-8 rounded transition-colors ${
              !isPlaying 
                ? 'bg-primary/20 border border-primary text-primary hover:bg-primary hover:text-white'
                : 'bg-muted/20 border border-border text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
            onClick={() => setIsPlaying(!isPlaying)}
            data-testid="button-play-pause"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
          <button 
            className="w-8 h-8 bg-muted/20 border border-border text-muted-foreground rounded hover:bg-muted hover:text-foreground transition-colors"
            onClick={() => setIsPlaying(false)}
            data-testid="button-stop"
          >
            <Square className="w-3 h-3" />
          </button>
          <button 
            className="w-8 h-8 bg-muted/20 border border-border text-muted-foreground rounded hover:bg-muted hover:text-foreground transition-colors"
            onClick={() => setCurrentTime(0)}
            data-testid="button-restart"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <span data-testid="text-current-time">00:{currentTime.toString().padStart(2, '0')}</span>
          <div className="w-24 bg-muted rounded-full h-1">
            <motion.div 
              className="bg-primary h-1 rounded-full"
              animate={{ width: `${(currentTime / 20) * 100}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <span data-testid="text-total-time">00:20</span>
        </div>
      </div>
    </DivineCard>
  );
}
