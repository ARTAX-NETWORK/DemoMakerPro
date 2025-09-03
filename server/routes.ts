import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { quantumAnalyzer } from "./ai/quantum-analyzer";
import { marketIntelligence } from "./ai/market-intelligence";
import { visualProcessor } from "./ai/visual-processor";
import { videoEngine } from "./rendering/video-engine";
import { packAssembler } from "./rendering/pack-assembler";
import { metricsMonitor } from "./system/metrics-monitor";
import { insertEffectSchema, insertRenderJobSchema, insertPackConfigSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // System metrics endpoints
  app.get("/api/metrics/current", async (req, res) => {
    try {
      const metrics = await metricsMonitor.getDetailedMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to get system metrics" });
    }
  });

  app.get("/api/metrics/history", async (req, res) => {
    try {
      const minutes = parseInt(req.query.minutes as string) || 60;
      const history = await metricsMonitor.getMetricsHistory(minutes);
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to get metrics history" });
    }
  });

  app.get("/api/metrics/alerts", async (req, res) => {
    try {
      const alerts = metricsMonitor.getActiveAlerts();
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to get alerts" });
    }
  });

  app.get("/api/system/info", async (req, res) => {
    try {
      const info = metricsMonitor.getSystemInfo();
      res.json(info);
    } catch (error) {
      res.status(500).json({ error: "Failed to get system info" });
    }
  });

  app.get("/api/system/optimize", async (req, res) => {
    try {
      const optimizations = await metricsMonitor.optimizePerformance();
      res.json({ optimizations });
    } catch (error) {
      res.status(500).json({ error: "Failed to get optimizations" });
    }
  });

  // AI Engine status
  app.get("/api/ai/engines", async (req, res) => {
    try {
      const engines = await storage.getAllAiEngines();
      res.json(engines);
    } catch (error) {
      res.status(500).json({ error: "Failed to get AI engines" });
    }
  });

  app.post("/api/ai/engines/:name/status", async (req, res) => {
    try {
      const { name } = req.params;
      const { status } = req.body;
      await storage.updateAiEngineStatus(name, status);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to update AI engine status" });
    }
  });

  // Effect analysis endpoints
  app.post("/api/effects/analyze", async (req, res) => {
    try {
      const { code, cssCode } = req.body;
      
      if (!code || typeof code !== 'string') {
        return res.status(400).json({ error: "Code is required" });
      }

      // Quantum analysis
      const analysis = await quantumAnalyzer.analyzeEffect(code, cssCode);
      
      // Visual analysis
      const visualAnalysis = await visualProcessor.analyzeVisualEffect(code, cssCode);
      
      // Optimization suggestions
      const optimizations = await visualProcessor.generateOptimizations(code, cssCode);

      res.json({
        quantum: analysis,
        visual: visualAnalysis,
        optimizations
      });
    } catch (error) {
      console.error('Analysis error:', error);
      res.status(500).json({ error: "Failed to analyze effect" });
    }
  });

  app.post("/api/effects", async (req, res) => {
    try {
      const effectData = insertEffectSchema.parse(req.body);
      const effect = await storage.createEffect(effectData);
      res.json(effect);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid effect data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create effect" });
    }
  });

  app.get("/api/effects", async (req, res) => {
    try {
      const effects = await storage.getAllEffects();
      res.json(effects);
    } catch (error) {
      res.status(500).json({ error: "Failed to get effects" });
    }
  });

  app.get("/api/effects/:id", async (req, res) => {
    try {
      const effect = await storage.getEffect(req.params.id);
      if (!effect) {
        return res.status(404).json({ error: "Effect not found" });
      }
      res.json(effect);
    } catch (error) {
      res.status(500).json({ error: "Failed to get effect" });
    }
  });

  // Market intelligence endpoints
  app.get("/api/market/insights", async (req, res) => {
    try {
      const insights = await storage.getAllMarketInsights();
      res.json(insights);
    } catch (error) {
      res.status(500).json({ error: "Failed to get market insights" });
    }
  });

  app.get("/api/market/predictions", async (req, res) => {
    try {
      const predictions = await marketIntelligence.analyzeMarketTrends();
      res.json(predictions);
    } catch (error) {
      res.status(500).json({ error: "Failed to get market predictions" });
    }
  });

  app.get("/api/market/contexts", async (req, res) => {
    try {
      const contexts = await marketIntelligence.getMarketContexts();
      res.json(contexts);
    } catch (error) {
      res.status(500).json({ error: "Failed to get market contexts" });
    }
  });

  app.post("/api/market/generate-variation", async (req, res) => {
    try {
      const { effectCode, targetMarket } = req.body;
      
      if (!effectCode || !targetMarket) {
        return res.status(400).json({ error: "Effect code and target market are required" });
      }

      const variation = await marketIntelligence.generateMarketVariation(effectCode, targetMarket);
      res.json({ variation });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate market variation" });
    }
  });

  // Render job endpoints
  app.post("/api/render/start", async (req, res) => {
    try {
      const jobData = insertRenderJobSchema.parse(req.body);
      const job = await storage.createRenderJob(jobData);
      
      // Start rendering process
      const config = videoEngine.getDefaultConfig(job.quality as any);
      const htmlContent = `<html><body><script>${req.body.effectCode}</script></body></html>`;
      
      videoEngine.startRender(job.id, htmlContent, config).catch(error => {
        console.error(`Render job ${job.id} failed:`, error);
        storage.updateRenderJob(job.id, { status: 'failed' });
      });
      
      res.json(job);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid render job data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to start render job" });
    }
  });

  app.get("/api/render/jobs", async (req, res) => {
    try {
      const jobs = await storage.getAllRenderJobs();
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ error: "Failed to get render jobs" });
    }
  });

  app.get("/api/render/jobs/:id", async (req, res) => {
    try {
      const job = await storage.getRenderJob(req.params.id);
      if (!job) {
        return res.status(404).json({ error: "Render job not found" });
      }
      
      // Get current progress from video engine
      const progress = videoEngine.getRenderProgress(req.params.id);
      if (progress) {
        await storage.updateRenderJob(req.params.id, { progress: progress.progress });
      }
      
      const updatedJob = await storage.getRenderJob(req.params.id);
      res.json(updatedJob);
    } catch (error) {
      res.status(500).json({ error: "Failed to get render job" });
    }
  });

  app.post("/api/render/jobs/:id/cancel", async (req, res) => {
    try {
      await videoEngine.cancelRender(req.params.id);
      await storage.updateRenderJob(req.params.id, { status: 'failed' });
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to cancel render job" });
    }
  });

  // Pack assembly endpoints
  app.post("/api/packs", async (req, res) => {
    try {
      const packData = insertPackConfigSchema.parse(req.body);
      const pack = await storage.createPackConfig(packData);
      
      // Start pack assembly process
      packAssembler.assemblePack(pack).catch(error => {
        console.error(`Pack assembly ${pack.id} failed:`, error);
      });
      
      res.json(pack);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid pack data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create pack" });
    }
  });

  app.get("/api/packs", async (req, res) => {
    try {
      const packs = await storage.getAllPackConfigs();
      res.json(packs);
    } catch (error) {
      res.status(500).json({ error: "Failed to get packs" });
    }
  });

  app.get("/api/packs/:id", async (req, res) => {
    try {
      const pack = await storage.getPackConfig(req.params.id);
      if (!pack) {
        return res.status(404).json({ error: "Pack not found" });
      }
      res.json(pack);
    } catch (error) {
      res.status(500).json({ error: "Failed to get pack" });
    }
  });

  app.post("/api/packs/:id/export", async (req, res) => {
    try {
      const { format = 'zip', compressionLevel = 6 } = req.body;
      const pack = await storage.getPackConfig(req.params.id);
      
      if (!pack || pack.status !== 'completed') {
        return res.status(400).json({ error: "Pack not ready for export" });
      }
      
      const packDir = `packs/${pack.id}`;
      const exportPath = await packAssembler.exportPack(packDir, {
        format,
        compressionLevel,
        includeSource: true,
        includeDocumentation: true,
        includePreviews: true
      });
      
      res.json({ exportPath });
    } catch (error) {
      res.status(500).json({ error: "Failed to export pack" });
    }
  });

  // Auto-generation endpoint
  app.post("/api/generate/auto-pack", async (req, res) => {
    try {
      const { effectCode, cssCode, targetMarket } = req.body;
      
      if (!effectCode) {
        return res.status(400).json({ error: "Effect code is required" });
      }

      // Step 1: Analyze effect
      const analysis = await quantumAnalyzer.analyzeEffect(effectCode, cssCode);
      
      // Step 2: Create effect in storage
      const effect = await storage.createEffect({
        name: `Auto-Generated Effect ${Date.now()}`,
        type: 'auto-generated',
        code: effectCode,
        cssCode,
        complexity: analysis.complexity,
        aiScore: analysis.aiScore,
        potential: analysis.potential,
        markets: analysis.recommendedMarkets
      });
      
      // Step 3: Generate market variations
      const variations: string[] = [];
      for (const market of analysis.recommendedMarkets) {
        const variation = await marketIntelligence.generateMarketVariation(effectCode, market);
        variations.push(variation);
      }
      
      // Step 4: Create pack configuration
      const packConfig = await storage.createPackConfig({
        name: `Auto Pack - ${effect.name}`,
        market: targetMarket || analysis.recommendedMarkets[0] || 'General',
        effects: [effect.id],
        qualitySettings: {
          '8K': true,
          '4K': true,
          'HD': true,
          'Mobile': true
        },
        status: 'processing'
      });
      
      // Step 5: Start render jobs for all qualities
      const qualities = ['8K', '4K', 'HD', 'Mobile'] as const;
      const renderJobs = [];
      
      for (const quality of qualities) {
        const job = await storage.createRenderJob({
          effectId: effect.id,
          name: `${effect.name} - ${quality}`,
          status: 'pending',
          quality,
          progress: 0
        });
        renderJobs.push(job);
        
        // Start rendering
        const config = videoEngine.getDefaultConfig(quality);
        const htmlContent = `<html><head><style>${cssCode}</style></head><body><script>${effectCode}</script></body></html>`;
        
        videoEngine.startRender(job.id, htmlContent, config).catch(error => {
          console.error(`Auto-render job ${job.id} failed:`, error);
          storage.updateRenderJob(job.id, { status: 'failed' });
        });
      }
      
      // Step 6: Start pack assembly (will wait for renders to complete)
      packAssembler.assemblePack(packConfig).catch(error => {
        console.error(`Auto-pack assembly ${packConfig.id} failed:`, error);
      });
      
      res.json({
        effect,
        packConfig,
        renderJobs,
        analysis,
        variations,
        message: "Auto-generation started successfully"
      });
    } catch (error) {
      console.error('Auto-generation error:', error);
      res.status(500).json({ error: "Failed to auto-generate pack" });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      version: "2.0.ULTIMATE",
      monitoring: metricsMonitor.isMonitoring()
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
