export interface VisualAnalysis {
  dominantColors: string[];
  animationType: string;
  visualComplexity: number;
  performanceScore: number;
  mobileCompatibility: number;
  accessibility: {
    contrastRatio: number;
    colorBlindFriendly: boolean;
    motionSafe: boolean;
  };
}

export interface OptimizationSuggestion {
  type: 'performance' | 'accessibility' | 'mobile' | 'browser';
  priority: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  implementation: string;
}

export class VisualProcessor {
  private isInitialized = false;

  async initialize(): Promise<void> {
    if (this.isInitialized) return;
    
    console.log('Initializing Visual AI Processor...');
    await this.loadVisualModels();
    this.isInitialized = true;
    console.log('Visual AI Processor initialized successfully');
  }

  private async loadVisualModels(): Promise<void> {
    // Simulate loading computer vision models
    return new Promise(resolve => setTimeout(resolve, 800));
  }

  async analyzeVisualEffect(code: string, cssCode?: string): Promise<VisualAnalysis> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    const dominantColors = this.extractColors(cssCode || '');
    const animationType = this.detectAnimationType(code, cssCode);
    const visualComplexity = this.calculateVisualComplexity(code, cssCode);
    const performanceScore = this.assessPerformance(code, cssCode);
    const mobileCompatibility = this.assessMobileCompatibility(cssCode || '');
    const accessibility = this.assessAccessibility(dominantColors, code, cssCode);

    return {
      dominantColors,
      animationType,
      visualComplexity,
      performanceScore,
      mobileCompatibility,
      accessibility
    };
  }

  private extractColors(cssCode: string): string[] {
    const colorRegex = /#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}|rgb\([^)]+\)|rgba\([^)]+\)|hsl\([^)]+\)|hsla\([^)]+\)/g;
    const matches = cssCode.match(colorRegex) || [];
    
    // Remove duplicates and return most prominent colors
    const uniqueColors = [...new Set(matches)];
    return uniqueColors.slice(0, 5);
  }

  private detectAnimationType(code: string, cssCode?: string): string {
    if (code.includes('particle') || cssCode?.includes('particle')) return 'Particle System';
    if (code.includes('Canvas') || code.includes('WebGL')) return '3D/Canvas Animation';
    if (cssCode?.includes('@keyframes')) return 'CSS Keyframe Animation';
    if (cssCode?.includes('transition')) return 'CSS Transition';
    if (code.includes('requestAnimationFrame')) return 'JavaScript Animation';
    return 'Static Effect';
  }

  private calculateVisualComplexity(code: string, cssCode?: string): number {
    let complexity = 0;

    // JavaScript complexity indicators
    const jsIndicators = [
      { pattern: /Canvas/g, weight: 3 },
      { pattern: /WebGL/g, weight: 4 },
      { pattern: /requestAnimationFrame/g, weight: 2 },
      { pattern: /Math\.(sin|cos|tan)/g, weight: 2 },
      { pattern: /particle/gi, weight: 3 },
      { pattern: /for\s*\(/g, weight: 1 }
    ];

    jsIndicators.forEach(indicator => {
      const matches = code.match(indicator.pattern);
      if (matches) complexity += matches.length * indicator.weight;
    });

    // CSS complexity indicators
    if (cssCode) {
      const cssIndicators = [
        { pattern: /@keyframes/g, weight: 2 },
        { pattern: /transform/g, weight: 1 },
        { pattern: /filter/g, weight: 2 },
        { pattern: /backdrop-filter/g, weight: 3 },
        { pattern: /gradient/g, weight: 1 },
        { pattern: /box-shadow/g, weight: 1 },
        { pattern: /clip-path/g, weight: 3 }
      ];

      cssIndicators.forEach(indicator => {
        const matches = cssCode.match(indicator.pattern);
        if (matches) complexity += matches.length * indicator.weight;
      });
    }

    return Math.min(10, Math.max(1, complexity / 3));
  }

  private assessPerformance(code: string, cssCode?: string): number {
    let score = 100;

    // Performance deductions
    if (code.includes('setInterval') && !code.includes('clearInterval')) score -= 15;
    if (code.includes('setTimeout') && code.match(/setTimeout/g)?.length! > 3) score -= 10;
    if (!code.includes('requestAnimationFrame') && code.includes('animation')) score -= 20;
    
    if (cssCode) {
      if (cssCode.includes('filter') && !cssCode.includes('will-change')) score -= 10;
      if (cssCode.includes('backdrop-filter')) score -= 5;
      if ((cssCode.match(/box-shadow/g)?.length || 0) > 3) score -= 10;
    }

    // Performance bonuses
    if (code.includes('requestAnimationFrame')) score += 10;
    if (cssCode?.includes('will-change')) score += 5;
    if (cssCode?.includes('transform3d')) score += 5;

    return Math.max(0, Math.min(100, score));
  }

  private assessMobileCompatibility(cssCode: string): number {
    let score = 50;

    // Mobile compatibility checks
    if (cssCode.includes('@media')) score += 30;
    if (cssCode.includes('mobile') || cssCode.includes('phone')) score += 10;
    if (cssCode.includes('touch-action')) score += 5;
    if (cssCode.includes('viewport')) score += 5;

    // Mobile unfriendly patterns
    if (cssCode.includes('hover:') && !cssCode.includes('touch:')) score -= 15;
    if ((cssCode.match(/animation/g)?.length || 0) > 5) score -= 10;

    return Math.max(0, Math.min(100, score));
  }

  private assessAccessibility(colors: string[], code: string, cssCode?: string): VisualAnalysis['accessibility'] {
    // Basic accessibility assessment
    const contrastRatio = this.calculateApproximateContrast(colors);
    const colorBlindFriendly = this.checkColorBlindFriendly(colors);
    const motionSafe = this.checkMotionSafety(code, cssCode);

    return {
      contrastRatio,
      colorBlindFriendly,
      motionSafe
    };
  }

  private calculateApproximateContrast(colors: string[]): number {
    // Simplified contrast calculation
    if (colors.length < 2) return 1;
    
    const lightColors = colors.filter(color => 
      color.includes('white') || color.includes('fff') || color.includes('light')
    ).length;
    
    const darkColors = colors.filter(color => 
      color.includes('black') || color.includes('000') || color.includes('dark')
    ).length;

    if (lightColors > 0 && darkColors > 0) return 4.5;
    return lightColors > darkColors ? 2.1 : 1.8;
  }

  private checkColorBlindFriendly(colors: string[]): boolean {
    // Check if design doesn't rely solely on color
    const hasPatterns = colors.some(color => 
      color.includes('pattern') || color.includes('stripe') || color.includes('dot')
    );
    
    // Check for good color combinations
    const hasGoodContrast = colors.some(color => 
      color.includes('#000') || color.includes('#fff') || color.includes('black') || color.includes('white')
    );

    return hasPatterns || hasGoodContrast;
  }

  private checkMotionSafety(code: string, cssCode?: string): boolean {
    // Check for excessive motion
    const hasIntenseMotion = code.includes('rotate') || 
                           cssCode?.includes('rotate') ||
                           code.includes('shake') ||
                           cssCode?.includes('shake');

    const hasMotionControls = code.includes('prefers-reduced-motion') ||
                             cssCode?.includes('prefers-reduced-motion');

    return !hasIntenseMotion || hasMotionControls;
  }

  async generateOptimizations(code: string, cssCode?: string): Promise<OptimizationSuggestion[]> {
    const analysis = await this.analyzeVisualEffect(code, cssCode);
    const suggestions: OptimizationSuggestion[] = [];

    // Performance optimizations
    if (analysis.performanceScore < 70) {
      suggestions.push({
        type: 'performance',
        priority: 'high',
        description: 'Optimiser les performances d\'animation',
        implementation: 'Utiliser transform au lieu de changer les propriétés de layout'
      });
    }

    if (!code.includes('requestAnimationFrame') && code.includes('animation')) {
      suggestions.push({
        type: 'performance',
        priority: 'critical',
        description: 'Utiliser requestAnimationFrame pour les animations fluides',
        implementation: 'Remplacer setInterval/setTimeout par requestAnimationFrame'
      });
    }

    // Mobile optimizations
    if (analysis.mobileCompatibility < 70) {
      suggestions.push({
        type: 'mobile',
        priority: 'high',
        description: 'Améliorer la compatibilité mobile',
        implementation: 'Ajouter des media queries et optimiser les animations pour mobile'
      });
    }

    // Accessibility optimizations
    if (analysis.accessibility.contrastRatio < 4.5) {
      suggestions.push({
        type: 'accessibility',
        priority: 'medium',
        description: 'Améliorer le contraste des couleurs',
        implementation: 'Ajuster les couleurs pour atteindre un ratio de contraste de 4.5:1'
      });
    }

    if (!analysis.accessibility.motionSafe) {
      suggestions.push({
        type: 'accessibility',
        priority: 'medium',
        description: 'Ajouter support pour prefers-reduced-motion',
        implementation: 'Inclure des variantes d\'animation réduites pour l\'accessibilité'
      });
    }

    return suggestions;
  }
}

export const visualProcessor = new VisualProcessor();
