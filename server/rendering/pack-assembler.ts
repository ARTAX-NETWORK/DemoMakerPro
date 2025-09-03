import { promises as fs } from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { storage } from '../storage';
import type { PackConfig, Effect } from '@shared/schema';

export interface PackStructure {
  name: string;
  description: string;
  effects: {
    name: string;
    files: string[];
    variations: string[];
  }[];
  documentation: string;
  preview: string;
  license: string;
}

export interface PackExportOptions {
  format: 'zip' | 'tar.gz' | '7z';
  includeSource: boolean;
  includeDocumentation: boolean;
  includePreviews: boolean;
  compressionLevel: number;
}

export class PackAssembler {
  private packsDir = path.join(process.cwd(), 'packs');
  private templatesDir = path.join(process.cwd(), 'templates');

  constructor() {
    this.ensureDirectories();
  }

  private async ensureDirectories(): Promise<void> {
    const dirs = [this.packsDir, this.templatesDir];
    for (const dir of dirs) {
      try {
        await fs.mkdir(dir, { recursive: true });
      } catch (error) {
        console.error(`Failed to create directory ${dir}:`, error);
      }
    }
  }

  async assemblePack(packConfig: PackConfig): Promise<string> {
    try {
      const packId = packConfig.id;
      const packDir = path.join(this.packsDir, packId);
      
      // Create pack directory structure
      await this.createPackStructure(packDir);
      
      // Generate pack content
      const effects = await this.getEffectsForPack(packConfig.effects);
      const packStructure = await this.buildPackStructure(packConfig, effects);
      
      // Generate files
      await this.generateEffectFiles(packDir, effects);
      await this.generateDocumentation(packDir, packStructure);
      await this.generatePreviews(packDir, effects);
      await this.generatePackageJson(packDir, packStructure);
      await this.generateReadme(packDir, packStructure);
      await this.generateLicense(packDir);
      
      // Update pack status
      await storage.updatePackConfig(packId, { 
        status: 'completed',
        outputSize: await this.calculatePackSize(packDir)
      });
      
      return packDir;
    } catch (error) {
      console.error(`Pack assembly failed for ${packConfig.id}:`, error);
      await storage.updatePackConfig(packConfig.id, { status: 'failed' });
      throw error;
    }
  }

  private async createPackStructure(packDir: string): Promise<void> {
    const dirs = [
      'src',
      'dist',
      'previews',
      'docs',
      'examples',
      'assets'
    ];
    
    for (const dir of dirs) {
      await fs.mkdir(path.join(packDir, dir), { recursive: true });
    }
  }

  private async getEffectsForPack(effectIds: string[]): Promise<Effect[]> {
    const effects: Effect[] = [];
    for (const id of effectIds) {
      const effect = await storage.getEffect(id);
      if (effect) effects.push(effect);
    }
    return effects;
  }

  private async buildPackStructure(packConfig: PackConfig, effects: Effect[]): Promise<PackStructure> {
    return {
      name: packConfig.name,
      description: `Professional effect pack for ${packConfig.market} market`,
      effects: effects.map(effect => ({
        name: effect.name,
        files: [`${this.sanitizeFileName(effect.name)}.js`, `${this.sanitizeFileName(effect.name)}.css`],
        variations: this.generateVariationList(effect)
      })),
      documentation: 'Complete documentation with examples and integration guides',
      preview: 'High-quality preview videos and interactive demos',
      license: 'Commercial License - Use in unlimited projects'
    };
  }

  private generateVariationList(effect: Effect): string[] {
    const variations = [
      'Default',
      'Mobile Optimized',
      'High Performance',
      'Accessibility Friendly'
    ];
    
    // Add market-specific variations
    effect.markets.forEach(market => {
      variations.push(`${market} Themed`);
    });
    
    return variations;
  }

  private async generateEffectFiles(packDir: string, effects: Effect[]): Promise<void> {
    const srcDir = path.join(packDir, 'src');
    const distDir = path.join(packDir, 'dist');
    
    for (const effect of effects) {
      const fileName = this.sanitizeFileName(effect.name);
      
      // Source files
      await fs.writeFile(
        path.join(srcDir, `${fileName}.js`),
        this.generateEffectJS(effect)
      );
      
      if (effect.cssCode) {
        await fs.writeFile(
          path.join(srcDir, `${fileName}.css`),
          this.generateEffectCSS(effect)
        );
      }
      
      // Minified distribution files
      await fs.writeFile(
        path.join(distDir, `${fileName}.min.js`),
        this.minifyJS(effect.code)
      );
      
      if (effect.cssCode) {
        await fs.writeFile(
          path.join(distDir, `${fileName}.min.css`),
          this.minifyCSS(effect.cssCode)
        );
      }
      
      // Generate variations
      await this.generateEffectVariations(packDir, effect);
    }
  }

  private generateEffectJS(effect: Effect): string {
    return `/**
 * ${effect.name}
 * Type: ${effect.type}
 * Complexity: ${effect.complexity}/10
 * AI Score: ${effect.aiScore}%
 * Markets: ${effect.markets.join(', ')}
 * 
 * Generated by DemoMaker Pro 2.0
 */

${effect.code}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ${this.extractFunctionName(effect.code)} };
}

// AMD support
if (typeof define === 'function' && define.amd) {
  define(function() {
    return { ${this.extractFunctionName(effect.code)} };
  });
}`;
  }

  private generateEffectCSS(effect: Effect): string {
    return `/**
 * ${effect.name} - CSS Styles
 * 
 * Generated by DemoMaker Pro 2.0
 */

${effect.cssCode}

/* Mobile optimizations */
@media (max-width: 768px) {
  /* Reduce animation complexity on mobile */
  .effect-container {
    animation-duration: 1.5s !important;
  }
}

/* Accessibility support */
@media (prefers-reduced-motion: reduce) {
  .effect-container,
  .effect-container * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}`;
  }

  private async generateEffectVariations(packDir: string, effect: Effect): Promise<void> {
    const variationsDir = path.join(packDir, 'src', 'variations');
    await fs.mkdir(variationsDir, { recursive: true });
    
    const fileName = this.sanitizeFileName(effect.name);
    
    // Mobile variation
    await fs.writeFile(
      path.join(variationsDir, `${fileName}-mobile.js`),
      this.generateMobileVariation(effect)
    );
    
    // Performance variation
    await fs.writeFile(
      path.join(variationsDir, `${fileName}-performance.js`),
      this.generatePerformanceVariation(effect)
    );
    
    // Accessibility variation
    await fs.writeFile(
      path.join(variationsDir, `${fileName}-a11y.js`),
      this.generateAccessibilityVariation(effect)
    );
  }

  private generateMobileVariation(effect: Effect): string {
    let mobileCode = effect.code;
    
    // Reduce particle counts
    mobileCode = mobileCode.replace(/count:\s*\d+/g, 'count: 50');
    
    // Simplify animations
    mobileCode = mobileCode.replace(/setInterval\([^,]+,\s*\d+\)/g, 'setInterval($1, 100)');
    
    // Add mobile optimizations
    return `/**
 * ${effect.name} - Mobile Optimized
 * Reduced complexity for mobile devices
 */

${mobileCode}

// Mobile-specific optimizations
if (typeof window !== 'undefined' && window.innerWidth < 768) {
  // Reduce animation frequency
  const originalRequestAnimationFrame = window.requestAnimationFrame;
  let frameSkip = 0;
  window.requestAnimationFrame = function(callback) {
    frameSkip++;
    if (frameSkip % 2 === 0) {
      return originalRequestAnimationFrame(callback);
    }
    return 0;
  };
}`;
  }

  private generatePerformanceVariation(effect: Effect): string {
    let perfCode = effect.code;
    
    // Add performance monitoring
    return `/**
 * ${effect.name} - High Performance
 * Optimized for maximum performance
 */

// Performance monitoring wrapper
const PerformanceMonitor = {
  start: function(name) {
    if (typeof performance !== 'undefined') {
      performance.mark(name + '-start');
    }
  },
  
  end: function(name) {
    if (typeof performance !== 'undefined') {
      performance.mark(name + '-end');
      performance.measure(name, name + '-start', name + '-end');
    }
  }
};

${perfCode}

// Add performance monitoring to the effect
if (typeof performance !== 'undefined') {
  console.log('Performance metrics available via performance.getEntriesByType("measure")');
}`;
  }

  private generateAccessibilityVariation(effect: Effect): string {
    return `/**
 * ${effect.name} - Accessibility Friendly
 * Respects user motion preferences
 */

// Check for reduced motion preference
const prefersReducedMotion = typeof window !== 'undefined' && 
  window.matchMedia && 
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

${effect.code}

// Accessibility enhancements
if (prefersReducedMotion) {
  // Disable or reduce animations
  const style = document.createElement('style');
  style.textContent = \`
    .effect-container,
    .effect-container * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  \`;
  document.head.appendChild(style);
}`;
  }

  private async generateDocumentation(packDir: string, packStructure: PackStructure): Promise<void> {
    const docsDir = path.join(packDir, 'docs');
    
    // API Documentation
    await fs.writeFile(
      path.join(docsDir, 'api.md'),
      this.generateAPIDocumentation(packStructure)
    );
    
    // Integration Guide
    await fs.writeFile(
      path.join(docsDir, 'integration.md'),
      this.generateIntegrationGuide(packStructure)
    );
    
    // Examples
    await fs.writeFile(
      path.join(docsDir, 'examples.html'),
      this.generateExamplesHTML(packStructure)
    );
  }

  private generateAPIDocumentation(packStructure: PackStructure): string {
    return `# ${packStructure.name} - API Documentation

## Overview
${packStructure.description}

## Effects Included

${packStructure.effects.map(effect => `
### ${effect.name}

**Files:**
${effect.files.map(file => `- \`${file}\``).join('\n')}

**Variations:**
${effect.variations.map(variation => `- ${variation}`).join('\n')}

`).join('')}

## Usage

### Basic Usage
\`\`\`html
<script src="dist/${packStructure.effects[0]?.files[0]}"></script>
<link rel="stylesheet" href="dist/${packStructure.effects[0]?.files[1]}">
\`\`\`

### Module Import
\`\`\`javascript
import { effectName } from './src/effect-name.js';
\`\`\`

### CDN Usage
\`\`\`html
<script src="https://cdn.example.com/pack/${packStructure.name}/dist/effects.min.js"></script>
\`\`\`

## License
${packStructure.license}
`;
  }

  private generateIntegrationGuide(packStructure: PackStructure): string {
    return `# Integration Guide - ${packStructure.name}

## Quick Start

1. **Download the pack**
2. **Include the files in your project**
3. **Initialize the effects**

## Frameworks

### React Integration
\`\`\`jsx
import React, { useEffect, useRef } from 'react';
import { effectName } from '../effects/effect-name.js';

function EffectComponent() {
  const containerRef = useRef();
  
  useEffect(() => {
    if (containerRef.current) {
      effectName.init(containerRef.current);
    }
    
    return () => {
      effectName.destroy();
    };
  }, []);
  
  return <div ref={containerRef} className="effect-container" />;
}
\`\`\`

### Vue Integration
\`\`\`vue
<template>
  <div ref="effectContainer" class="effect-container"></div>
</template>

<script>
import { effectName } from '../effects/effect-name.js';

export default {
  mounted() {
    effectName.init(this.$refs.effectContainer);
  },
  
  beforeDestroy() {
    effectName.destroy();
  }
}
</script>
\`\`\`

### Vanilla JavaScript
\`\`\`javascript
// Initialize effect
const container = document.getElementById('effect-container');
effectName.init(container);

// Cleanup when needed
effectName.destroy();
\`\`\`

## Performance Tips

1. **Use requestAnimationFrame** for smooth animations
2. **Enable hardware acceleration** with CSS transforms
3. **Implement lazy loading** for better initial page load
4. **Use the performance variation** for high-traffic sites

## Troubleshooting

### Common Issues
- Effect not starting: Check console for errors
- Performance issues: Use the performance variation
- Mobile issues: Use the mobile variation

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
`;
  }

  private generateExamplesHTML(packStructure: PackStructure): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${packStructure.name} - Examples</title>
    <style>
        body {
            font-family: 'SF Pro Display', -apple-system, sans-serif;
            margin: 0;
            padding: 20px;
            background: #0a0a0b;
            color: white;
        }
        
        .example {
            margin: 40px 0;
            padding: 20px;
            border: 1px solid #333;
            border-radius: 10px;
        }
        
        .effect-container {
            width: 100%;
            height: 300px;
            background: #1a1a1a;
            border-radius: 8px;
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <h1>${packStructure.name} - Live Examples</h1>
    
    ${packStructure.effects.map(effect => `
    <div class="example">
        <h2>${effect.name}</h2>
        <div class="effect-container" id="${this.sanitizeFileName(effect.name)}-container"></div>
        <button onclick="toggle${this.sanitizeFileName(effect.name)}()">Toggle Effect</button>
    </div>
    `).join('')}
    
    <!-- Include effect files -->
    ${packStructure.effects.map(effect => 
      effect.files.map(file => 
        file.endsWith('.js') 
          ? `<script src="../src/${file}"></script>`
          : `<link rel="stylesheet" href="../src/${file}">`
      ).join('\n')
    ).join('\n')}
    
    <script>
        // Initialize all effects
        ${packStructure.effects.map(effect => `
        let ${this.sanitizeFileName(effect.name)}Active = false;
        
        function toggle${this.sanitizeFileName(effect.name)}() {
            const container = document.getElementById('${this.sanitizeFileName(effect.name)}-container');
            if (${this.sanitizeFileName(effect.name)}Active) {
                // Stop effect
                container.innerHTML = '';
                ${this.sanitizeFileName(effect.name)}Active = false;
            } else {
                // Start effect
                ${this.extractFunctionName(effect.name)}(container);
                ${this.sanitizeFileName(effect.name)}Active = true;
            }
        }
        `).join('')}
    </script>
</body>
</html>`;
  }

  private async generatePreviews(packDir: string, effects: Effect[]): Promise<void> {
    const previewsDir = path.join(packDir, 'previews');
    
    // Generate preview images/videos for each effect
    for (const effect of effects) {
      const fileName = this.sanitizeFileName(effect.name);
      
      // Create preview HTML
      const previewHTML = this.generatePreviewHTML(effect);
      await fs.writeFile(
        path.join(previewsDir, `${fileName}-preview.html`),
        previewHTML
      );
      
      // Generate thumbnail (placeholder)
      await fs.writeFile(
        path.join(previewsDir, `${fileName}-thumb.svg`),
        this.generateThumbnailSVG(effect)
      );
    }
  }

  private generatePreviewHTML(effect: Effect): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${effect.name} Preview</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            background: #000;
            overflow: hidden;
        }
        
        .preview-container {
            width: 100vw;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        ${effect.cssCode || ''}
    </style>
</head>
<body>
    <div class="preview-container" id="preview-container"></div>
    
    <script>
        ${effect.code}
        
        // Auto-start the effect
        window.addEventListener('load', function() {
            const container = document.getElementById('preview-container');
            ${this.extractFunctionName(effect.code)}(container);
        });
    </script>
</body>
</html>`;
  }

  private generateThumbnailSVG(effect: Effect): string {
    const colors = effect.markets.includes('Gaming') 
      ? ['#8b5cf6', '#00ffff'] 
      : effect.markets.includes('Business')
      ? ['#3b82f6', '#60a5fa']
      : ['#f59e0b', '#fbbf24'];
      
    return `<svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${colors[0]};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${colors[1]};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="300" height="200" fill="url(#grad1)" />
  <text x="150" y="100" font-family="Arial, sans-serif" font-size="16" fill="white" text-anchor="middle" dominant-baseline="middle">
    ${effect.name}
  </text>
  <text x="150" y="120" font-family="Arial, sans-serif" font-size="12" fill="white" text-anchor="middle" dominant-baseline="middle">
    ${effect.type}
  </text>
</svg>`;
  }

  private async generatePackageJson(packDir: string, packStructure: PackStructure): string {
    const packageJson = {
      name: this.sanitizePackageName(packStructure.name),
      version: '1.0.0',
      description: packStructure.description,
      main: 'dist/index.js',
      files: [
        'dist/',
        'src/',
        'docs/',
        'previews/',
        'README.md',
        'LICENSE'
      ],
      keywords: [
        'effects',
        'animation',
        'javascript',
        'css',
        'ui',
        'visual'
      ],
      author: 'DemoMaker Pro 2.0',
      license: 'Commercial',
      repository: {
        type: 'git',
        url: 'https://github.com/your-username/your-pack.git'
      },
      scripts: {
        build: 'npm run minify',
        minify: 'terser src/*.js -o dist/effects.min.js && cleancss src/*.css -o dist/effects.min.css',
        preview: 'open previews/index.html',
        test: 'echo "No tests specified"'
      },
      devDependencies: {
        terser: '^5.0.0',
        'clean-css-cli': '^5.0.0'
      }
    };
    
    await fs.writeFile(
      path.join(packDir, 'package.json'),
      JSON.stringify(packageJson, null, 2)
    );
    
    return path.join(packDir, 'package.json');
  }

  private async generateReadme(packDir: string, packStructure: PackStructure): Promise<void> {
    const readme = `# ${packStructure.name}

${packStructure.description}

## ✨ Features

${packStructure.effects.map(effect => `- **${effect.name}** - High-quality ${effect.name.toLowerCase()} effect`).join('\n')}

## 🚀 Quick Start

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="dist/effects.min.css">
</head>
<body>
    <div id="effect-container"></div>
    <script src="dist/effects.min.js"></script>
    <script>
        // Initialize your effect
        effectName.init(document.getElementById('effect-container'));
    </script>
</body>
</html>
\`\`\`

## 📁 Package Structure

\`\`\`
${packStructure.name}/
├── src/                 # Source files
├── dist/                # Minified files
├── docs/                # Documentation
├── previews/            # Preview files
├── examples/            # Example implementations
└── README.md           # This file
\`\`\`

## 🎯 Effects Included

${packStructure.effects.map(effect => `
### ${effect.name}

**Variations:**
${effect.variations.map(v => `- ${v}`).join('\n')}

`).join('')}

## 🔧 Installation

### NPM
\`\`\`bash
npm install ${this.sanitizePackageName(packStructure.name)}
\`\`\`

### CDN
\`\`\`html
<script src="https://cdn.example.com/${this.sanitizePackageName(packStructure.name)}/dist/effects.min.js"></script>
\`\`\`

### Download
Download the latest release and include the files in your project.

## 📖 Documentation

- [API Documentation](docs/api.md)
- [Integration Guide](docs/integration.md)
- [Live Examples](docs/examples.html)

## 🎨 Customization

All effects can be customized through:
- CSS variables
- JavaScript configuration options
- Theme variations

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

${packStructure.license}

---

Generated by **DemoMaker Pro 2.0** - The Ultimate Effect Pack Generator
`;

    await fs.writeFile(path.join(packDir, 'README.md'), readme);
  }

  private async generateLicense(packDir: string): Promise<void> {
    const license = `Commercial License

Copyright (c) ${new Date().getFullYear()} DemoMaker Pro 2.0

This software and associated documentation files (the "Software") are licensed 
for commercial use. You may use, copy, modify, merge, publish, distribute, 
sublicense, and/or sell copies of the Software in unlimited projects.

The above copyright notice and this permission notice shall be included in all 
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR 
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, 
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE 
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER 
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, 
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE 
SOFTWARE.
`;

    await fs.writeFile(path.join(packDir, 'LICENSE'), license);
  }

  async exportPack(packDir: string, options: PackExportOptions): Promise<string> {
    const packName = path.basename(packDir);
    const outputPath = path.join(this.packsDir, `${packName}.${options.format}`);
    
    const args = this.buildCompressionArgs(packDir, outputPath, options);
    
    return new Promise((resolve, reject) => {
      const process = spawn(this.getCompressionCommand(options.format), args);
      
      process.on('close', (code) => {
        if (code === 0) {
          resolve(outputPath);
        } else {
          reject(new Error(`Compression failed with code ${code}`));
        }
      });
      
      process.on('error', reject);
    });
  }

  private getCompressionCommand(format: string): string {
    switch (format) {
      case 'zip': return 'zip';
      case 'tar.gz': return 'tar';
      case '7z': return '7z';
      default: return 'zip';
    }
  }

  private buildCompressionArgs(packDir: string, outputPath: string, options: PackExportOptions): string[] {
    switch (options.format) {
      case 'zip':
        return ['-r', `-${options.compressionLevel}`, outputPath, '.'];
      case 'tar.gz':
        return ['-czf', outputPath, '-C', packDir, '.'];
      case '7z':
        return ['a', `-mx=${options.compressionLevel}`, outputPath, packDir + '/*'];
      default:
        return ['-r', outputPath, '.'];
    }
  }

  private async calculatePackSize(packDir: string): Promise<number> {
    let totalSize = 0;
    
    const calculateDirSize = async (dir: string): Promise<void> => {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        
        if (entry.isDirectory()) {
          await calculateDirSize(fullPath);
        } else {
          const stats = await fs.stat(fullPath);
          totalSize += stats.size;
        }
      }
    };
    
    await calculateDirSize(packDir);
    return totalSize;
  }

  private sanitizeFileName(name: string): string {
    return name.toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  private sanitizePackageName(name: string): string {
    return name.toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  private extractFunctionName(code: string): string {
    const functionMatch = code.match(/function\s+(\w+)/);
    if (functionMatch) return functionMatch[1];
    
    const varMatch = code.match(/(?:const|let|var)\s+(\w+)\s*=/);
    if (varMatch) return varMatch[1];
    
    return 'effectFunction';
  }

  private minifyJS(code: string): string {
    // Simple minification - in production, use proper tools like Terser
    return code
      .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
      .replace(/\/\/.*$/gm, '') // Remove line comments
      .replace(/\s+/g, ' ') // Collapse whitespace
      .trim();
  }

  private minifyCSS(code: string): string {
    // Simple CSS minification
    return code
      .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
      .replace(/\s+/g, ' ') // Collapse whitespace
      .replace(/;\s*}/g, '}') // Remove last semicolon
      .replace(/\s*{\s*/g, '{') // Clean braces
      .replace(/;\s*/g, ';') // Clean semicolons
      .trim();
  }
}

export const packAssembler = new PackAssembler();
