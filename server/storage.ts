import { 
  type User, 
  type InsertUser, 
  type Effect,
  type InsertEffect,
  type RenderJob,
  type InsertRenderJob,
  type PackConfig,
  type InsertPackConfig,
  type SystemMetrics,
  type InsertSystemMetrics,
  type MarketInsight,
  type InsertMarketInsight,
  type AiEngine,
  type InsertAiEngine
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Effect management
  createEffect(effect: InsertEffect): Promise<Effect>;
  getEffect(id: string): Promise<Effect | undefined>;
  getAllEffects(): Promise<Effect[]>;
  updateEffect(id: string, updates: Partial<Effect>): Promise<Effect | undefined>;

  // Render job management
  createRenderJob(job: InsertRenderJob): Promise<RenderJob>;
  getRenderJob(id: string): Promise<RenderJob | undefined>;
  getAllRenderJobs(): Promise<RenderJob[]>;
  updateRenderJob(id: string, updates: Partial<RenderJob>): Promise<RenderJob | undefined>;
  getRenderJobsByStatus(status: string): Promise<RenderJob[]>;

  // Pack configuration management
  createPackConfig(pack: InsertPackConfig): Promise<PackConfig>;
  getPackConfig(id: string): Promise<PackConfig | undefined>;
  getAllPackConfigs(): Promise<PackConfig[]>;
  updatePackConfig(id: string, updates: Partial<PackConfig>): Promise<PackConfig | undefined>;

  // System metrics
  recordSystemMetrics(metrics: InsertSystemMetrics): Promise<SystemMetrics>;
  getLatestSystemMetrics(): Promise<SystemMetrics | undefined>;
  getSystemMetricsHistory(limit?: number): Promise<SystemMetrics[]>;

  // Market insights
  createOrUpdateMarketInsight(insight: InsertMarketInsight): Promise<MarketInsight>;
  getMarketInsight(marketName: string): Promise<MarketInsight | undefined>;
  getAllMarketInsights(): Promise<MarketInsight[]>;

  // AI Engine management
  createOrUpdateAiEngine(engine: InsertAiEngine): Promise<AiEngine>;
  getAiEngine(name: string): Promise<AiEngine | undefined>;
  getAllAiEngines(): Promise<AiEngine[]>;
  updateAiEngineStatus(name: string, status: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private effects: Map<string, Effect> = new Map();
  private renderJobs: Map<string, RenderJob> = new Map();
  private packConfigs: Map<string, PackConfig> = new Map();
  private systemMetrics: SystemMetrics[] = [];
  private marketInsights: Map<string, MarketInsight> = new Map();
  private aiEngines: Map<string, AiEngine> = new Map();

  constructor() {
    // Initialize with default AI engines
    this.initializeAiEngines();
    this.initializeMarketInsights();
  }

  private initializeAiEngines() {
    const defaultEngines: InsertAiEngine[] = [
      { name: "Quantum Analyzer", type: "quantum-analyzer", status: "active", performance: 97.8 },
      { name: "Visual AI", type: "visual-ai", status: "active", performance: 94.2 },
      { name: "Market AI", type: "market-ai", status: "active", performance: 96.5 },
      { name: "Evolution Engine", type: "evolution-engine", status: "standby", performance: 92.1 }
    ];

    defaultEngines.forEach(engine => {
      const id = randomUUID();
      const fullEngine: AiEngine = { 
        ...engine, 
        id, 
        lastActive: new Date() 
      };
      this.aiEngines.set(engine.name, fullEngine);
    });
  }

  private initializeMarketInsights() {
    const defaultInsights: InsertMarketInsight[] = [
      { marketName: "Gaming/Esports", trend: "up", popularity: 92, demandLevel: "high", avgRevenue: 4500 },
      { marketName: "Business/Corporate", trend: "up", popularity: 85, demandLevel: "high", avgRevenue: 3200 },
      { marketName: "Luxury/Wedding", trend: "down", popularity: 68, demandLevel: "medium", avgRevenue: 2800 },
      { marketName: "Medical/Health", trend: "up", popularity: 76, demandLevel: "medium", avgRevenue: 3100 },
      { marketName: "Education", trend: "stable", popularity: 71, demandLevel: "medium", avgRevenue: 2400 },
      { marketName: "Tech/Startup", trend: "up", popularity: 88, demandLevel: "high", avgRevenue: 4100 }
    ];

    defaultInsights.forEach(insight => {
      const id = randomUUID();
      const fullInsight: MarketInsight = { 
        ...insight, 
        id, 
        updatedAt: new Date() 
      };
      this.marketInsights.set(insight.marketName, fullInsight);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Effect methods
  async createEffect(effect: InsertEffect): Promise<Effect> {
    const id = randomUUID();
    const newEffect: Effect = { 
      ...effect, 
      id, 
      createdAt: new Date() 
    };
    this.effects.set(id, newEffect);
    return newEffect;
  }

  async getEffect(id: string): Promise<Effect | undefined> {
    return this.effects.get(id);
  }

  async getAllEffects(): Promise<Effect[]> {
    return Array.from(this.effects.values());
  }

  async updateEffect(id: string, updates: Partial<Effect>): Promise<Effect | undefined> {
    const effect = this.effects.get(id);
    if (!effect) return undefined;
    
    const updatedEffect = { ...effect, ...updates };
    this.effects.set(id, updatedEffect);
    return updatedEffect;
  }

  // Render job methods
  async createRenderJob(job: InsertRenderJob): Promise<RenderJob> {
    const id = randomUUID();
    const newJob: RenderJob = { 
      ...job, 
      id, 
      createdAt: new Date(),
      completedAt: null
    };
    this.renderJobs.set(id, newJob);
    return newJob;
  }

  async getRenderJob(id: string): Promise<RenderJob | undefined> {
    return this.renderJobs.get(id);
  }

  async getAllRenderJobs(): Promise<RenderJob[]> {
    return Array.from(this.renderJobs.values());
  }

  async updateRenderJob(id: string, updates: Partial<RenderJob>): Promise<RenderJob | undefined> {
    const job = this.renderJobs.get(id);
    if (!job) return undefined;
    
    const updatedJob = { ...job, ...updates };
    if (updates.status === 'completed' && !updatedJob.completedAt) {
      updatedJob.completedAt = new Date();
    }
    this.renderJobs.set(id, updatedJob);
    return updatedJob;
  }

  async getRenderJobsByStatus(status: string): Promise<RenderJob[]> {
    return Array.from(this.renderJobs.values()).filter(job => job.status === status);
  }

  // Pack config methods
  async createPackConfig(pack: InsertPackConfig): Promise<PackConfig> {
    const id = randomUUID();
    const newPack: PackConfig = { 
      ...pack, 
      id, 
      createdAt: new Date() 
    };
    this.packConfigs.set(id, newPack);
    return newPack;
  }

  async getPackConfig(id: string): Promise<PackConfig | undefined> {
    return this.packConfigs.get(id);
  }

  async getAllPackConfigs(): Promise<PackConfig[]> {
    return Array.from(this.packConfigs.values());
  }

  async updatePackConfig(id: string, updates: Partial<PackConfig>): Promise<PackConfig | undefined> {
    const pack = this.packConfigs.get(id);
    if (!pack) return undefined;
    
    const updatedPack = { ...pack, ...updates };
    this.packConfigs.set(id, updatedPack);
    return updatedPack;
  }

  // System metrics methods
  async recordSystemMetrics(metrics: InsertSystemMetrics): Promise<SystemMetrics> {
    const id = randomUUID();
    const newMetrics: SystemMetrics = { 
      ...metrics, 
      id, 
      timestamp: new Date() 
    };
    this.systemMetrics.push(newMetrics);
    
    // Keep only last 1000 records
    if (this.systemMetrics.length > 1000) {
      this.systemMetrics.shift();
    }
    
    return newMetrics;
  }

  async getLatestSystemMetrics(): Promise<SystemMetrics | undefined> {
    return this.systemMetrics[this.systemMetrics.length - 1];
  }

  async getSystemMetricsHistory(limit: number = 100): Promise<SystemMetrics[]> {
    return this.systemMetrics.slice(-limit);
  }

  // Market insights methods
  async createOrUpdateMarketInsight(insight: InsertMarketInsight): Promise<MarketInsight> {
    const existing = this.marketInsights.get(insight.marketName);
    const id = existing?.id || randomUUID();
    const newInsight: MarketInsight = { 
      ...insight, 
      id, 
      updatedAt: new Date() 
    };
    this.marketInsights.set(insight.marketName, newInsight);
    return newInsight;
  }

  async getMarketInsight(marketName: string): Promise<MarketInsight | undefined> {
    return this.marketInsights.get(marketName);
  }

  async getAllMarketInsights(): Promise<MarketInsight[]> {
    return Array.from(this.marketInsights.values());
  }

  // AI Engine methods
  async createOrUpdateAiEngine(engine: InsertAiEngine): Promise<AiEngine> {
    const existing = this.aiEngines.get(engine.name);
    const id = existing?.id || randomUUID();
    const newEngine: AiEngine = { 
      ...engine, 
      id, 
      lastActive: new Date() 
    };
    this.aiEngines.set(engine.name, newEngine);
    return newEngine;
  }

  async getAiEngine(name: string): Promise<AiEngine | undefined> {
    return this.aiEngines.get(name);
  }

  async getAllAiEngines(): Promise<AiEngine[]> {
    return Array.from(this.aiEngines.values());
  }

  async updateAiEngineStatus(name: string, status: string): Promise<void> {
    const engine = this.aiEngines.get(name);
    if (engine) {
      engine.status = status;
      engine.lastActive = new Date();
      this.aiEngines.set(name, engine);
    }
  }
}

export const storage = new MemStorage();
