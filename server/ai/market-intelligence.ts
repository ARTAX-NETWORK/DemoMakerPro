import { storage } from '../storage';
import type { MarketInsight } from '@shared/schema';

export interface MarketPrediction {
  marketName: string;
  trendDirection: 'up' | 'down' | 'stable';
  confidence: number;
  factors: string[];
  opportunities: string[];
}

export interface MarketContext {
  id: string;
  name: string;
  theme: string;
  colorScheme: string[];
  typography: string;
  ambiance: string;
  targetAudience: string;
}

export class MarketIntelligence {
  private contexts: MarketContext[] = [
    {
      id: 'business-premium',
      name: 'Business Premium',
      theme: 'Corporate Elegance',
      colorScheme: ['#1e40af', '#3b82f6', '#60a5fa', '#ffffff'],
      typography: 'Clean Sans-Serif',
      ambiance: 'Professional, Trustworthy',
      targetAudience: 'Corporate executives, B2B companies'
    },
    {
      id: 'gaming-cyber',
      name: 'Gaming Cyber',
      theme: 'Futuristic Neon',
      colorScheme: ['#8b5cf6', '#a855f7', '#00ffff', '#ff00ff'],
      typography: 'Futuristic Display',
      ambiance: 'High-energy, Competitive',
      targetAudience: 'Gamers, Esports teams, Streamers'
    },
    {
      id: 'medical-clean',
      name: 'Medical Clean',
      theme: 'Healthcare Professional',
      colorScheme: ['#10b981', '#34d399', '#ffffff', '#f8fafc'],
      typography: 'Readable Sans-Serif',
      ambiance: 'Clean, Trustworthy, Calming',
      targetAudience: 'Healthcare providers, Medical companies'
    },
    {
      id: 'luxury-wedding',
      name: 'Luxury Wedding',
      theme: 'Romantic Elegance',
      colorScheme: ['#f59e0b', '#fbbf24', '#fef3c7', '#fffbeb'],
      typography: 'Elegant Script',
      ambiance: 'Romantic, Luxurious, Timeless',
      targetAudience: 'Wedding planners, Luxury brands'
    },
    {
      id: 'tech-startup',
      name: 'Tech Startup',
      theme: 'Innovation Focus',
      colorScheme: ['#6366f1', '#8b5cf6', '#ec4899', '#f97316'],
      typography: 'Modern Sans-Serif',
      ambiance: 'Innovative, Dynamic, Forward-thinking',
      targetAudience: 'Startups, Tech companies, Innovators'
    },
    {
      id: 'education-friendly',
      name: 'Education Friendly',
      theme: 'Learning Environment',
      colorScheme: ['#059669', '#10b981', '#fbbf24', '#f59e0b'],
      typography: 'Friendly Sans-Serif',
      ambiance: 'Approachable, Educational, Inspiring',
      targetAudience: 'Educational institutions, E-learning platforms'
    }
  ];

  async analyzeMarketTrends(): Promise<MarketPrediction[]> {
    const insights = await storage.getAllMarketInsights();
    const predictions: MarketPrediction[] = [];

    for (const insight of insights) {
      const prediction = await this.generateMarketPrediction(insight);
      predictions.push(prediction);
    }

    return predictions;
  }

  private async generateMarketPrediction(insight: MarketInsight): Promise<MarketPrediction> {
    // Simulate AI-based market analysis
    const trendFactors = this.analyzeTrendFactors(insight);
    const confidence = this.calculateConfidence(insight);
    const opportunities = this.identifyOpportunities(insight);

    return {
      marketName: insight.marketName,
      trendDirection: insight.trend as 'up' | 'down' | 'stable',
      confidence,
      factors: trendFactors,
      opportunities
    };
  }

  private analyzeTrendFactors(insight: MarketInsight): string[] {
    const factors: string[] = [];
    
    if (insight.popularity > 80) {
      factors.push('Forte demande du marché');
    }
    
    if (insight.avgRevenue > 3000) {
      factors.push('Potentiel de revenus élevé');
    }
    
    if (insight.trend === 'up') {
      factors.push('Croissance soutenue');
    }
    
    // Market-specific factors
    switch (insight.marketName) {
      case 'Gaming/Esports':
        factors.push('Expansion de l\'industrie du gaming');
        factors.push('Croissance des plateformes de streaming');
        break;
      case 'Business/Corporate':
        factors.push('Digitalisation des entreprises');
        factors.push('Demande pour le contenu professionnel');
        break;
      case 'Medical/Health':
        factors.push('Focus accru sur la santé digitale');
        factors.push('Réglementations favorables');
        break;
    }

    return factors;
  }

  private calculateConfidence(insight: MarketInsight): number {
    let confidence = 0.5;
    
    // Base confidence on popularity and trend consistency
    confidence += (insight.popularity / 100) * 0.3;
    
    if (insight.trend === 'up') confidence += 0.2;
    if (insight.trend === 'stable') confidence += 0.1;
    
    // Revenue factor
    if (insight.avgRevenue > 3000) confidence += 0.2;
    else if (insight.avgRevenue > 2000) confidence += 0.1;
    
    return Math.min(1, confidence);
  }

  private identifyOpportunities(insight: MarketInsight): string[] {
    const opportunities: string[] = [];
    
    if (insight.popularity < 70) {
      opportunities.push('Marché sous-exploité avec potentiel de croissance');
    }
    
    if (insight.trend === 'up') {
      opportunities.push('Momentum positif pour nouveaux produits');
    }
    
    if (insight.avgRevenue > 3000) {
      opportunities.push('Segment premium avec marge élevée');
    }

    // Market-specific opportunities
    switch (insight.marketName) {
      case 'Gaming/Esports':
        opportunities.push('Partenariats avec streamers populaires');
        opportunities.push('Intégration avec plateformes gaming');
        break;
      case 'Business/Corporate':
        opportunities.push('Solutions pour télétravail');
        opportunities.push('Outils de présentation interactive');
        break;
      case 'Medical/Health':
        opportunities.push('Applications de télémédecine');
        opportunities.push('Interfaces patient-friendly');
        break;
    }

    return opportunities;
  }

  async getMarketContexts(): Promise<MarketContext[]> {
    return this.contexts;
  }

  async generateMarketVariation(effectCode: string, targetMarket: string): Promise<string> {
    const context = this.contexts.find(c => c.name.toLowerCase().includes(targetMarket.toLowerCase()));
    
    if (!context) {
      return effectCode; // Return original if no context found
    }

    // Simulate AI-based code adaptation for target market
    let adaptedCode = effectCode;

    // Apply color scheme adaptations
    context.colorScheme.forEach((color, index) => {
      const placeholder = `var(--market-color-${index + 1})`;
      adaptedCode = adaptedCode.replace(new RegExp(placeholder, 'g'), color);
    });

    // Apply market-specific modifications
    switch (context.id) {
      case 'business-premium':
        adaptedCode = this.applyBusinessModifications(adaptedCode);
        break;
      case 'gaming-cyber':
        adaptedCode = this.applyGamingModifications(adaptedCode);
        break;
      case 'medical-clean':
        adaptedCode = this.applyMedicalModifications(adaptedCode);
        break;
      case 'luxury-wedding':
        adaptedCode = this.applyLuxuryModifications(adaptedCode);
        break;
    }

    return adaptedCode;
  }

  private applyBusinessModifications(code: string): string {
    // Make animations more subtle for business context
    return code
      .replace(/ease-in-out/g, 'ease-out')
      .replace(/animation-duration:\s*\d+ms/g, 'animation-duration: 800ms')
      .replace(/transform:\s*scale\([1-9]\)/g, 'transform: scale(1.05)');
  }

  private applyGamingModifications(code: string): string {
    // Make animations more intense for gaming context
    return code
      .replace(/ease-out/g, 'cubic-bezier(0.68, -0.55, 0.265, 1.55)')
      .replace(/animation-duration:\s*\d+ms/g, 'animation-duration: 300ms')
      .replace(/transform:\s*scale\([\d.]+\)/g, 'transform: scale(1.2)');
  }

  private applyMedicalModifications(code: string): string {
    // Make animations calm and professional for medical context
    return code
      .replace(/ease-in-out/g, 'ease-in')
      .replace(/animation-duration:\s*\d+ms/g, 'animation-duration: 1200ms')
      .replace(/transform:\s*scale\([1-9]\)/g, 'transform: scale(1.02)');
  }

  private applyLuxuryModifications(code: string): string {
    // Make animations elegant for luxury context
    return code
      .replace(/cubic-bezier\([^)]+\)/g, 'cubic-bezier(0.25, 0.46, 0.45, 0.94)')
      .replace(/animation-duration:\s*\d+ms/g, 'animation-duration: 1500ms')
      .replace(/transform:\s*scale\([\d.]+\)/g, 'transform: scale(1.08)');
  }
}

export const marketIntelligence = new MarketIntelligence();
