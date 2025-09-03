/**
 * Genetic Algorithm Optimizer - Advanced AI Evolution System
 * Autonomous optimization using genetic algorithms and neural evolution
 */

export interface GeneticIndividual {
  id: string;
  dna: EffectDNA;
  fitness: number;
  generation: number;
  parentIds: string[];
  mutations: number;
  performance: PerformanceMetrics;
}

export interface EffectDNA {
  colorGenes: ColorGene[];
  motionGenes: MotionGene[];
  timingGenes: TimingGene[];
  compositionGenes: CompositionGene[];
  qualityGenes: QualityGene[];
}

export interface ColorGene {
  hue: number;
  saturation: number;
  brightness: number;
  dominance: number;
  harmony: number;
}

export interface MotionGene {
  velocity: number;
  acceleration: number;
  easing: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'bounce' | 'elastic';
  direction: number;
  intensity: number;
}

export interface TimingGene {
  duration: number;
  delay: number;
  staggering: number;
  loopCount: number;
  reversible: boolean;
}

export interface CompositionGene {
  ruleOfThirds: number;
  goldenRatio: number;
  balance: number;
  contrast: number;
  focus: number;
}

export interface QualityGene {
  resolution: number;
  frameRate: number;
  bitrate: number;
  compression: number;
  antiAliasing: number;
}

export interface PerformanceMetrics {
  renderTime: number;
  fileSize: number;
  marketScore: number;
  viralityPotential: number;
  userEngagement: number;
  conversionRate: number;
}

export interface EvolutionConfig {
  populationSize: number;
  generationsLimit: number;
  mutationRate: number;
  crossoverRate: number;
  elitismRate: number;
  fitnessThreshold: number;
}

export class GeneticOptimizer {
  private population: GeneticIndividual[] = [];
  private currentGeneration: number = 0;
  private bestIndividuals: GeneticIndividual[] = [];
  private evolutionHistory: Map<number, PerformanceMetrics> = new Map();
  
  private readonly config: EvolutionConfig = {
    populationSize: 50,
    generationsLimit: 100,
    mutationRate: 0.15,
    crossoverRate: 0.75,
    elitismRate: 0.1,
    fitnessThreshold: 0.95
  };

  constructor() {
    this.initializePopulation();
    console.log('🧬 Genetic Optimizer initialized with quantum evolution algorithms');
  }

  private initializePopulation(): void {
    console.log('🧪 Creating initial population with diverse genetic material...');
    
    this.population = [];
    for (let i = 0; i < this.config.populationSize; i++) {
      const individual: GeneticIndividual = {
        id: this.generateGeneticId(),
        dna: this.generateRandomDNA(),
        fitness: 0,
        generation: 0,
        parentIds: [],
        mutations: 0,
        performance: this.createEmptyPerformance()
      };
      
      this.population.push(individual);
    }

    console.log(`✅ Population initialized with ${this.population.length} individuals`);
  }

  private generateGeneticId(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = 'DNA_';
    for (let i = 0; i < 12; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
  }

  private generateRandomDNA(): EffectDNA {
    return {
      colorGenes: this.generateColorGenes(),
      motionGenes: this.generateMotionGenes(),
      timingGenes: this.generateTimingGenes(),
      compositionGenes: this.generateCompositionGenes(),
      qualityGenes: this.generateQualityGenes()
    };
  }

  private generateColorGenes(): ColorGene[] {
    const numGenes = 3 + Math.floor(Math.random() * 4);
    const genes: ColorGene[] = [];

    for (let i = 0; i < numGenes; i++) {
      genes.push({
        hue: Math.random() * 360,
        saturation: 0.3 + Math.random() * 0.7,
        brightness: 0.2 + Math.random() * 0.8,
        dominance: Math.random(),
        harmony: Math.random()
      });
    }

    return genes;
  }

  private generateMotionGenes(): MotionGene[] {
    const easings = ['linear', 'ease-in', 'ease-out', 'ease-in-out', 'bounce', 'elastic'] as const;
    const numGenes = 2 + Math.floor(Math.random() * 3);
    const genes: MotionGene[] = [];

    for (let i = 0; i < numGenes; i++) {
      genes.push({
        velocity: Math.random() * 2,
        acceleration: Math.random() * 1.5,
        easing: easings[Math.floor(Math.random() * easings.length)],
        direction: Math.random() * 360,
        intensity: Math.random()
      });
    }

    return genes;
  }

  private generateTimingGenes(): TimingGene[] {
    return [{
      duration: 1 + Math.random() * 4,
      delay: Math.random() * 0.5,
      staggering: Math.random() * 0.3,
      loopCount: Math.floor(Math.random() * 5) + 1,
      reversible: Math.random() > 0.5
    }];
  }

  private generateCompositionGenes(): CompositionGene[] {
    return [{
      ruleOfThirds: Math.random(),
      goldenRatio: Math.random(),
      balance: Math.random(),
      contrast: Math.random(),
      focus: Math.random()
    }];
  }

  private generateQualityGenes(): QualityGene[] {
    return [{
      resolution: 0.5 + Math.random() * 0.5, // 50-100% quality
      frameRate: 0.6 + Math.random() * 0.4, // 60-100% of max
      bitrate: 0.4 + Math.random() * 0.6,
      compression: 0.3 + Math.random() * 0.4,
      antiAliasing: Math.random()
    }];
  }

  private createEmptyPerformance(): PerformanceMetrics {
    return {
      renderTime: 0,
      fileSize: 0,
      marketScore: 0,
      viralityPotential: 0,
      userEngagement: 0,
      conversionRate: 0
    };
  }

  async evolveGeneration(): Promise<GeneticIndividual[]> {
    console.log(`🧬 Evolving generation ${this.currentGeneration + 1}...`);

    // Evaluate fitness for all individuals
    await this.evaluatePopulation();

    // Sort by fitness (descending)
    this.population.sort((a, b) => b.fitness - a.fitness);

    // Check if we've reached the fitness threshold
    const bestFitness = this.population[0].fitness;
    if (bestFitness >= this.config.fitnessThreshold) {
      console.log(`🎯 Evolution complete! Best fitness: ${bestFitness.toFixed(3)}`);
      return this.population.slice(0, 10); // Return top 10
    }

    // Store best individuals
    const eliteCount = Math.floor(this.config.populationSize * this.config.elitismRate);
    this.bestIndividuals = [...this.population.slice(0, eliteCount)];

    // Create new generation
    const newPopulation: GeneticIndividual[] = [];

    // Keep elite individuals
    newPopulation.push(...this.bestIndividuals);

    // Fill rest with crossover and mutation
    while (newPopulation.length < this.config.populationSize) {
      const parent1 = this.selectParent();
      const parent2 = this.selectParent();
      
      if (Math.random() < this.config.crossoverRate) {
        const offspring = this.crossover(parent1, parent2);
        
        if (Math.random() < this.config.mutationRate) {
          this.mutate(offspring);
        }
        
        newPopulation.push(offspring);
      }
    }

    this.population = newPopulation;
    this.currentGeneration++;

    // Store evolution history
    this.evolutionHistory.set(this.currentGeneration, {
      renderTime: this.calculateAverageMetric('renderTime'),
      fileSize: this.calculateAverageMetric('fileSize'),
      marketScore: this.calculateAverageMetric('marketScore'),
      viralityPotential: this.calculateAverageMetric('viralityPotential'),
      userEngagement: this.calculateAverageMetric('userEngagement'),
      conversionRate: this.calculateAverageMetric('conversionRate')
    });

    console.log(`✅ Generation ${this.currentGeneration} evolved. Best fitness: ${bestFitness.toFixed(3)}`);
    return this.population.slice(0, 10);
  }

  private async evaluatePopulation(): Promise<void> {
    for (const individual of this.population) {
      individual.fitness = await this.calculateFitness(individual);
      individual.performance = await this.simulatePerformance(individual);
    }
  }

  private async calculateFitness(individual: GeneticIndividual): Promise<number> {
    // Multi-objective fitness function
    const colorScore = this.evaluateColorGenes(individual.dna.colorGenes);
    const motionScore = this.evaluateMotionGenes(individual.dna.motionGenes);
    const timingScore = this.evaluateTimingGenes(individual.dna.timingGenes);
    const compositionScore = this.evaluateCompositionGenes(individual.dna.compositionGenes);
    const qualityScore = this.evaluateQualityGenes(individual.dna.qualityGenes);

    // Weighted fitness calculation
    const fitness = (
      colorScore * 0.25 +
      motionScore * 0.25 +
      timingScore * 0.15 +
      compositionScore * 0.2 +
      qualityScore * 0.15
    );

    return Math.min(1, fitness);
  }

  private evaluateColorGenes(genes: ColorGene[]): number {
    let score = 0;
    
    genes.forEach(gene => {
      // Evaluate color psychology effectiveness
      const psychologyScore = this.calculateColorPsychology(gene);
      const harmonyScore = gene.harmony;
      const dominanceScore = Math.min(1, gene.dominance * 1.2);
      
      score += (psychologyScore + harmonyScore + dominanceScore) / 3;
    });

    return score / genes.length;
  }

  private calculateColorPsychology(gene: ColorGene): number {
    // Advanced color psychology scoring
    const { hue, saturation, brightness } = gene;
    
    // Optimal ranges for different psychological effects
    let psychologyScore = 0;
    
    // High-energy colors (reds, oranges)
    if (hue >= 0 && hue <= 60) {
      psychologyScore += saturation * 0.8 + brightness * 0.6;
    }
    // Trust colors (blues)
    else if (hue >= 200 && hue <= 260) {
      psychologyScore += (1 - saturation * 0.3) * 0.7 + brightness * 0.5;
    }
    // Creative colors (purples, magentas)
    else if (hue >= 270 && hue <= 320) {
      psychologyScore += saturation * 0.9 + brightness * 0.7;
    }
    // Growth colors (greens)
    else if (hue >= 80 && hue <= 160) {
      psychologyScore += saturation * 0.6 + brightness * 0.8;
    }

    return Math.min(1, psychologyScore);
  }

  private evaluateMotionGenes(genes: MotionGene[]): number {
    let score = 0;
    
    genes.forEach(gene => {
      const velocityScore = this.calculateOptimalVelocity(gene.velocity);
      const easingScore = this.evaluateEasing(gene.easing);
      const intensityScore = gene.intensity;
      
      score += (velocityScore + easingScore + intensityScore) / 3;
    });

    return score / genes.length;
  }

  private calculateOptimalVelocity(velocity: number): number {
    // Optimal velocity range for visual appeal
    const optimal = 1.2;
    const difference = Math.abs(velocity - optimal);
    return Math.max(0, 1 - difference / optimal);
  }

  private evaluateEasing(easing: MotionGene['easing']): number {
    const easingScores = {
      'linear': 0.4,
      'ease-in': 0.6,
      'ease-out': 0.7,
      'ease-in-out': 0.85,
      'bounce': 0.9,
      'elastic': 0.8
    };
    return easingScores[easing] || 0.5;
  }

  private evaluateTimingGenes(genes: TimingGene[]): number {
    const gene = genes[0]; // Single timing gene
    
    const durationScore = this.calculateOptimalDuration(gene.duration);
    const delayScore = gene.delay <= 0.3 ? 1 : 0.7;
    const staggerScore = gene.staggering <= 0.2 ? 1 : 0.8;
    const loopScore = gene.loopCount >= 1 && gene.loopCount <= 3 ? 1 : 0.6;
    
    return (durationScore + delayScore + staggerScore + loopScore) / 4;
  }

  private calculateOptimalDuration(duration: number): number {
    // Optimal duration is 2-3 seconds for most effects
    if (duration >= 2 && duration <= 3) return 1;
    if (duration >= 1.5 && duration <= 4) return 0.8;
    if (duration >= 1 && duration <= 5) return 0.6;
    return 0.4;
  }

  private evaluateCompositionGenes(genes: CompositionGene[]): number {
    const gene = genes[0];
    
    return (gene.ruleOfThirds + gene.goldenRatio + gene.balance + gene.contrast + gene.focus) / 5;
  }

  private evaluateQualityGenes(genes: QualityGene[]): number {
    const gene = genes[0];
    
    // Balance quality vs performance
    const qualityScore = (gene.resolution + gene.frameRate + gene.antiAliasing) / 3;
    const efficiencyScore = (1 - gene.bitrate) * 0.5 + (1 - gene.compression) * 0.5;
    
    return qualityScore * 0.7 + efficiencyScore * 0.3;
  }

  private async simulatePerformance(individual: GeneticIndividual): Promise<PerformanceMetrics> {
    // Simulate realistic performance metrics based on DNA
    const dna = individual.dna;
    
    const renderTime = this.estimateRenderTime(dna);
    const fileSize = this.estimateFileSize(dna);
    const marketScore = individual.fitness * (0.8 + Math.random() * 0.4);
    const viralityPotential = this.calculateViralityFromDNA(dna);
    const userEngagement = marketScore * (0.7 + Math.random() * 0.6);
    const conversionRate = userEngagement * (0.1 + Math.random() * 0.15);
    
    return {
      renderTime,
      fileSize,
      marketScore,
      viralityPotential,
      userEngagement,
      conversionRate
    };
  }

  private estimateRenderTime(dna: EffectDNA): number {
    const baseTime = 5; // seconds
    
    const complexityFactor = (
      dna.colorGenes.length * 0.5 +
      dna.motionGenes.length * 1.2 +
      dna.qualityGenes[0].resolution * 2 +
      dna.qualityGenes[0].frameRate * 1.5
    );
    
    return baseTime + complexityFactor;
  }

  private estimateFileSize(dna: EffectDNA): number {
    const baseSizeMB = 2;
    
    const sizeFactor = (
      dna.qualityGenes[0].resolution * 10 +
      dna.qualityGenes[0].frameRate * 5 +
      (1 - dna.qualityGenes[0].compression) * 3
    );
    
    return baseSizeMB + sizeFactor;
  }

  private calculateViralityFromDNA(dna: EffectDNA): number {
    const colorVirality = this.calculateColorVirality(dna.colorGenes);
    const motionVirality = this.calculateMotionVirality(dna.motionGenes);
    const timingVirality = this.calculateTimingVirality(dna.timingGenes[0]);
    
    return (colorVirality + motionVirality + timingVirality) / 3;
  }

  private calculateColorVirality(genes: ColorGene[]): number {
    let virality = 0;
    
    genes.forEach(gene => {
      // Bright, saturated colors tend to be more viral
      const brightnessFactor = gene.brightness > 0.6 ? 1.2 : 0.8;
      const saturationFactor = gene.saturation > 0.7 ? 1.3 : 0.9;
      virality += gene.dominance * brightnessFactor * saturationFactor;
    });
    
    return Math.min(1, virality / genes.length);
  }

  private calculateMotionVirality(genes: MotionGene[]): number {
    let virality = 0;
    
    genes.forEach(gene => {
      const velocityFactor = gene.velocity > 1.5 ? 1.2 : gene.velocity > 1 ? 1 : 0.8;
      const easingBonus = gene.easing === 'bounce' ? 1.3 : gene.easing === 'elastic' ? 1.2 : 1;
      virality += gene.intensity * velocityFactor * easingBonus;
    });
    
    return Math.min(1, virality / genes.length);
  }

  private calculateTimingVirality(gene: TimingGene): number {
    // Short, punchy effects tend to be more viral
    const durationFactor = gene.duration <= 2 ? 1.2 : gene.duration <= 3 ? 1 : 0.8;
    const loopFactor = gene.loopCount === 1 ? 1.1 : 1;
    
    return Math.min(1, durationFactor * loopFactor);
  }

  private selectParent(): GeneticIndividual {
    // Tournament selection
    const tournamentSize = 5;
    const tournament = [];
    
    for (let i = 0; i < tournamentSize; i++) {
      const randomIndex = Math.floor(Math.random() * this.population.length);
      tournament.push(this.population[randomIndex]);
    }
    
    tournament.sort((a, b) => b.fitness - a.fitness);
    return tournament[0];
  }

  private crossover(parent1: GeneticIndividual, parent2: GeneticIndividual): GeneticIndividual {
    const offspring: GeneticIndividual = {
      id: this.generateGeneticId(),
      dna: {
        colorGenes: this.crossoverColorGenes(parent1.dna.colorGenes, parent2.dna.colorGenes),
        motionGenes: this.crossoverMotionGenes(parent1.dna.motionGenes, parent2.dna.motionGenes),
        timingGenes: Math.random() > 0.5 ? parent1.dna.timingGenes : parent2.dna.timingGenes,
        compositionGenes: Math.random() > 0.5 ? parent1.dna.compositionGenes : parent2.dna.compositionGenes,
        qualityGenes: this.crossoverQualityGenes(parent1.dna.qualityGenes, parent2.dna.qualityGenes)
      },
      fitness: 0,
      generation: this.currentGeneration + 1,
      parentIds: [parent1.id, parent2.id],
      mutations: 0,
      performance: this.createEmptyPerformance()
    };
    
    return offspring;
  }

  private crossoverColorGenes(genes1: ColorGene[], genes2: ColorGene[]): ColorGene[] {
    const result: ColorGene[] = [];
    const maxLength = Math.max(genes1.length, genes2.length);
    
    for (let i = 0; i < maxLength; i++) {
      const gene1 = genes1[i];
      const gene2 = genes2[i];
      
      if (gene1 && gene2) {
        // Blend genes
        result.push({
          hue: Math.random() > 0.5 ? gene1.hue : gene2.hue,
          saturation: (gene1.saturation + gene2.saturation) / 2,
          brightness: (gene1.brightness + gene2.brightness) / 2,
          dominance: Math.max(gene1.dominance, gene2.dominance),
          harmony: (gene1.harmony + gene2.harmony) / 2
        });
      } else if (gene1) {
        result.push({ ...gene1 });
      } else if (gene2) {
        result.push({ ...gene2 });
      }
    }
    
    return result;
  }

  private crossoverMotionGenes(genes1: MotionGene[], genes2: MotionGene[]): MotionGene[] {
    const result: MotionGene[] = [];
    const maxLength = Math.max(genes1.length, genes2.length);
    
    for (let i = 0; i < maxLength; i++) {
      const gene1 = genes1[i];
      const gene2 = genes2[i];
      
      if (gene1 && gene2) {
        result.push({
          velocity: (gene1.velocity + gene2.velocity) / 2,
          acceleration: (gene1.acceleration + gene2.acceleration) / 2,
          easing: Math.random() > 0.5 ? gene1.easing : gene2.easing,
          direction: Math.random() > 0.5 ? gene1.direction : gene2.direction,
          intensity: Math.max(gene1.intensity, gene2.intensity)
        });
      } else if (gene1) {
        result.push({ ...gene1 });
      } else if (gene2) {
        result.push({ ...gene2 });
      }
    }
    
    return result;
  }

  private crossoverQualityGenes(genes1: QualityGene[], genes2: QualityGene[]): QualityGene[] {
    const gene1 = genes1[0];
    const gene2 = genes2[0];
    
    return [{
      resolution: (gene1.resolution + gene2.resolution) / 2,
      frameRate: Math.max(gene1.frameRate, gene2.frameRate),
      bitrate: (gene1.bitrate + gene2.bitrate) / 2,
      compression: Math.min(gene1.compression, gene2.compression),
      antiAliasing: (gene1.antiAliasing + gene2.antiAliasing) / 2
    }];
  }

  private mutate(individual: GeneticIndividual): void {
    const mutationStrength = 0.1;
    individual.mutations++;
    
    // Mutate color genes
    individual.dna.colorGenes.forEach(gene => {
      if (Math.random() < 0.3) {
        gene.hue += (Math.random() - 0.5) * 60;
        gene.hue = ((gene.hue % 360) + 360) % 360;
      }
      if (Math.random() < 0.3) {
        gene.saturation = Math.max(0, Math.min(1, gene.saturation + (Math.random() - 0.5) * mutationStrength));
      }
    });
    
    // Mutate motion genes
    individual.dna.motionGenes.forEach(gene => {
      if (Math.random() < 0.3) {
        gene.velocity += (Math.random() - 0.5) * mutationStrength * 2;
        gene.velocity = Math.max(0.1, gene.velocity);
      }
    });
    
    // Mutate quality genes
    if (Math.random() < 0.2) {
      const qualityGene = individual.dna.qualityGenes[0];
      qualityGene.resolution = Math.max(0.1, Math.min(1, qualityGene.resolution + (Math.random() - 0.5) * mutationStrength));
    }
  }

  private calculateAverageMetric(metric: keyof PerformanceMetrics): number {
    const sum = this.population.reduce((acc, ind) => acc + ind.performance[metric], 0);
    return sum / this.population.length;
  }

  async optimizeEffectAutonomously(targetMetrics: Partial<PerformanceMetrics>): Promise<GeneticIndividual> {
    console.log('🎯 Starting autonomous optimization for target metrics...');
    
    let generations = 0;
    let bestIndividual = this.population[0];
    
    while (generations < this.config.generationsLimit) {
      const evolved = await this.evolveGeneration();
      const currentBest = evolved[0];
      
      if (currentBest.fitness > bestIndividual.fitness) {
        bestIndividual = currentBest;
      }
      
      // Check if target metrics are met
      if (this.meetsTargetMetrics(currentBest.performance, targetMetrics)) {
        console.log(`🏆 Target metrics achieved in ${generations + 1} generations!`);
        break;
      }
      
      generations++;
    }
    
    console.log(`✅ Optimization complete. Best fitness: ${bestIndividual.fitness.toFixed(3)}`);
    return bestIndividual;
  }

  private meetsTargetMetrics(performance: PerformanceMetrics, targets: Partial<PerformanceMetrics>): boolean {
    for (const [metric, target] of Object.entries(targets)) {
      if (target !== undefined && performance[metric as keyof PerformanceMetrics] < target) {
        return false;
      }
    }
    return true;
  }

  getEvolutionStatus(): { 
    generation: number; 
    populationSize: number; 
    bestFitness: number; 
    averageFitness: number;
    evolutionHistory: Array<{ generation: number; metrics: PerformanceMetrics }>;
  } {
    const bestFitness = this.population.length > 0 ? Math.max(...this.population.map(ind => ind.fitness)) : 0;
    const averageFitness = this.population.length > 0 ? this.population.reduce((sum, ind) => sum + ind.fitness, 0) / this.population.length : 0;
    
    const evolutionHistory = Array.from(this.evolutionHistory.entries()).map(([gen, metrics]) => ({
      generation: gen,
      metrics
    }));
    
    return {
      generation: this.currentGeneration,
      populationSize: this.population.length,
      bestFitness,
      averageFitness,
      evolutionHistory
    };
  }

  getBestIndividuals(count: number = 10): GeneticIndividual[] {
    return [...this.population]
      .sort((a, b) => b.fitness - a.fitness)
      .slice(0, count);
  }
}

export const geneticOptimizer = new GeneticOptimizer();