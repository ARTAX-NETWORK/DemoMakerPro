import { spawn } from 'child_process';
import { promises as fs } from 'fs';
import path from 'path';

export interface RenderConfig {
  width: number;
  height: number;
  fps: number;
  duration: number;
  quality: '8K' | '4K' | 'HD' | 'Mobile';
  format: 'mp4' | 'webm' | 'mov';
  codec: string;
  bitrate: string;
}

export interface RenderProgress {
  jobId: string;
  progress: number;
  currentFrame: number;
  totalFrames: number;
  estimatedTimeRemaining: number;
  status: 'starting' | 'rendering' | 'encoding' | 'completed' | 'failed';
}

export class VideoEngine {
  private activeJobs = new Map<string, RenderProgress>();
  private outputDir = path.join(process.cwd(), 'outputs');

  constructor() {
    this.ensureOutputDirectory();
  }

  private async ensureOutputDirectory(): Promise<void> {
    try {
      await fs.mkdir(this.outputDir, { recursive: true });
    } catch (error) {
      console.error('Failed to create output directory:', error);
    }
  }

  async startRender(jobId: string, htmlContent: string, config: RenderConfig): Promise<void> {
    try {
      // Initialize render progress
      const totalFrames = config.duration * config.fps;
      this.activeJobs.set(jobId, {
        jobId,
        progress: 0,
        currentFrame: 0,
        totalFrames,
        estimatedTimeRemaining: 0,
        status: 'starting'
      });

      // Create temporary HTML file
      const tempHtmlPath = path.join(this.outputDir, `${jobId}.html`);
      await fs.writeFile(tempHtmlPath, htmlContent);

      // Generate frames using Puppeteer-like approach
      await this.generateFrames(jobId, tempHtmlPath, config);

      // Encode video using FFmpeg
      await this.encodeVideo(jobId, config);

      // Cleanup temporary files
      await this.cleanup(jobId);

      this.updateJobStatus(jobId, { status: 'completed', progress: 100 });
    } catch (error) {
      console.error(`Render job ${jobId} failed:`, error);
      this.updateJobStatus(jobId, { status: 'failed' });
    }
  }

  private async generateFrames(jobId: string, htmlPath: string, config: RenderConfig): Promise<void> {
    this.updateJobStatus(jobId, { status: 'rendering' });
    
    const framesDir = path.join(this.outputDir, `${jobId}_frames`);
    await fs.mkdir(framesDir, { recursive: true });

    // Simulate frame generation (in real implementation, use Puppeteer)
    const totalFrames = config.duration * config.fps;
    
    for (let frame = 0; frame < totalFrames; frame++) {
      if (this.activeJobs.get(jobId)?.status === 'failed') break;

      // Simulate frame generation time
      await new Promise(resolve => setTimeout(resolve, 50));
      
      // Create placeholder frame file (in real implementation, capture actual frame)
      const framePath = path.join(framesDir, `frame_${frame.toString().padStart(6, '0')}.png`);
      
      // In real implementation: Use Puppeteer to capture frame at specific timestamp
      // await this.captureFrameWithPuppeteer(htmlPath, framePath, frame / config.fps);
      
      // For now, create empty file to simulate
      await fs.writeFile(framePath, '');

      const progress = Math.round((frame / totalFrames) * 70); // 70% for frame generation
      const estimatedTimeRemaining = ((totalFrames - frame) * 50) / 1000;
      
      this.updateJobStatus(jobId, {
        progress,
        currentFrame: frame,
        estimatedTimeRemaining
      });
    }
  }

  private async encodeVideo(jobId: string, config: RenderConfig): Promise<void> {
    this.updateJobStatus(jobId, { status: 'encoding', progress: 70 });
    
    const framesDir = path.join(this.outputDir, `${jobId}_frames`);
    const outputPath = path.join(this.outputDir, `${jobId}.${config.format}`);
    
    const ffmpegArgs = this.buildFFmpegArgs(framesDir, outputPath, config);
    
    return new Promise((resolve, reject) => {
      const ffmpeg = spawn('ffmpeg', ffmpegArgs, { stdio: 'pipe' });
      
      let progress = 70;
      const progressInterval = setInterval(() => {
        if (progress < 95) {
          progress += 5;
          this.updateJobStatus(jobId, { progress });
        }
      }, 500);

      ffmpeg.on('close', (code) => {
        clearInterval(progressInterval);
        if (code === 0) {
          this.updateJobStatus(jobId, { progress: 100 });
          resolve();
        } else {
          reject(new Error(`FFmpeg process exited with code ${code}`));
        }
      });

      ffmpeg.on('error', (error) => {
        clearInterval(progressInterval);
        reject(error);
      });
    });
  }

  private buildFFmpegArgs(framesDir: string, outputPath: string, config: RenderConfig): string[] {
    const qualitySettings = this.getQualitySettings(config.quality);
    
    return [
      '-y', // Overwrite output files
      '-framerate', config.fps.toString(),
      '-i', path.join(framesDir, 'frame_%06d.png'),
      '-c:v', config.codec,
      '-b:v', config.bitrate,
      '-pix_fmt', 'yuv420p',
      '-vf', `scale=${config.width}:${config.height}`,
      ...qualitySettings,
      outputPath
    ];
  }

  private getQualitySettings(quality: RenderConfig['quality']): string[] {
    switch (quality) {
      case '8K':
        return ['-preset', 'slow', '-crf', '18'];
      case '4K':
        return ['-preset', 'medium', '-crf', '20'];
      case 'HD':
        return ['-preset', 'fast', '-crf', '23'];
      case 'Mobile':
        return ['-preset', 'veryfast', '-crf', '26'];
      default:
        return ['-preset', 'medium', '-crf', '23'];
    }
  }

  private async cleanup(jobId: string): Promise<void> {
    try {
      const framesDir = path.join(this.outputDir, `${jobId}_frames`);
      const tempHtmlPath = path.join(this.outputDir, `${jobId}.html`);
      
      await fs.rm(framesDir, { recursive: true, force: true });
      await fs.rm(tempHtmlPath, { force: true });
    } catch (error) {
      console.warn(`Cleanup warning for job ${jobId}:`, error);
    }
  }

  private updateJobStatus(jobId: string, updates: Partial<RenderProgress>): void {
    const job = this.activeJobs.get(jobId);
    if (job) {
      Object.assign(job, updates);
      this.activeJobs.set(jobId, job);
    }
  }

  getRenderProgress(jobId: string): RenderProgress | undefined {
    return this.activeJobs.get(jobId);
  }

  getAllActiveJobs(): RenderProgress[] {
    return Array.from(this.activeJobs.values());
  }

  async cancelRender(jobId: string): Promise<void> {
    const job = this.activeJobs.get(jobId);
    if (job) {
      job.status = 'failed';
      this.activeJobs.set(jobId, job);
      await this.cleanup(jobId);
    }
  }

  getDefaultConfig(quality: RenderConfig['quality']): RenderConfig {
    const configs = {
      '8K': { width: 7680, height: 4320, bitrate: '50M', codec: 'libx264' },
      '4K': { width: 3840, height: 2160, bitrate: '20M', codec: 'libx264' },
      'HD': { width: 1920, height: 1080, bitrate: '8M', codec: 'libx264' },
      'Mobile': { width: 720, height: 1280, bitrate: '2M', codec: 'libx264' }
    };

    const config = configs[quality];
    return {
      ...config,
      fps: 60,
      duration: 10,
      quality,
      format: 'mp4'
    };
  }
}

export const videoEngine = new VideoEngine();
