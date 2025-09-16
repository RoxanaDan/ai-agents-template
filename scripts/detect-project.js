#!/usr/bin/env node

/**
 * Project Detection and Adaptation System
 * Automatically detects project type and technology stack
 */

const fs = require('fs');
const path = require('path');

class ProjectDetector {
  constructor(projectPath) {
    this.projectPath = projectPath;
    this.detectedInfo = {
      projectType: null,
      technologies: {},
      frameworks: {},
      databases: {},
      buildTools: {},
      confidence: {}
    };
  }

  async detect() {
    console.log('🔍 Detecting project type and technology stack...');
    
    // File-based detection
    await this.detectByFiles();
    
    // Dependency-based detection
    await this.detectByDependencies();
    
    // Structure-based detection
    await this.detectByStructure();
    
    // Calculate confidence scores
    this.calculateConfidence();
    
    // Generate project summary
    await this.generateProjectSummary();
    
    console.log('✅ Project detection complete!');
    return this.detectedInfo;
  }

  async detectByFiles() {
    const files = await this.getProjectFiles();
    
    // Project type detection
    const projectTypePatterns = {
      'web_application': ['package.json', 'requirements.txt', 'composer.json', 'Cargo.toml', 'go.mod', 'pom.xml', 'build.gradle'],
      'mobile_application': ['android/', 'ios/', 'pubspec.yaml', 'react-native', 'flutter', 'xamarin'],
      'api_service': ['api/', 'routes/', 'controllers/', 'endpoints/', 'swagger', 'openapi', 'graphql'],
      'data_science': ['jupyter', 'notebooks/', 'requirements.txt', 'environment.yml', 'Dockerfile', 'pipeline/'],
      'infrastructure': ['terraform', 'ansible', 'docker', 'kubernetes', 'helm', 'pulumi', 'cloudformation']
    };

    for (const [type, patterns] of Object.entries(projectTypePatterns)) {
      const matches = patterns.filter(pattern => 
        files.some(file => file.includes(pattern))
      );
      if (matches.length > 0) {
        this.detectedInfo.projectType = type;
        this.detectedInfo.confidence.projectType = matches.length / patterns.length;
        break;
      }
    }

    // Technology detection
    const techPatterns = {
      'javascript': ['package.json', '*.js', '*.jsx'],
      'typescript': ['tsconfig.json', '*.ts', '*.tsx'],
      'python': ['requirements.txt', '*.py', 'setup.py'],
      'java': ['pom.xml', 'build.gradle', '*.java'],
      'csharp': ['*.csproj', '*.sln', '*.cs'],
      'go': ['go.mod', '*.go'],
      'rust': ['Cargo.toml', '*.rs'],
      'php': ['composer.json', '*.php']
    };

    for (const [tech, patterns] of Object.entries(techPatterns)) {
      const matches = patterns.filter(pattern => 
        files.some(file => file.includes(pattern))
      );
      if (matches.length > 0) {
        this.detectedInfo.technologies[tech] = true;
        this.detectedInfo.confidence[tech] = matches.length / patterns.length;
      }
    }
  }

  async detectByDependencies() {
    const packageFiles = ['package.json', 'requirements.txt', 'composer.json', 'Cargo.toml', 'go.mod', 'pom.xml'];
    
    for (const file of packageFiles) {
      const filePath = path.join(this.projectPath, file);
      if (fs.existsSync(filePath)) {
        try {
          const content = fs.readFileSync(filePath, 'utf8');
          const data = JSON.parse(content);
          
          if (file === 'package.json') {
            await this.analyzeNodeDependencies(data);
          } else if (file === 'requirements.txt') {
            await this.analyzePythonDependencies(content);
          }
        } catch (error) {
          console.warn(`Warning: Could not parse ${file}:`, error.message);
        }
      }
    }
  }

  async analyzeNodeDependencies(packageJson) {
    const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };
    
    // Framework detection
    const frameworks = {
      'react': ['react', 'react-dom'],
      'vue': ['vue', '@vue/cli'],
      'angular': ['@angular/core'],
      'svelte': ['svelte'],
      'express': ['express'],
      'next': ['next'],
      'nuxt': ['nuxt'],
      'sveltekit': ['@sveltejs/kit']
    };

    for (const [framework, packages] of Object.entries(frameworks)) {
      const matches = packages.filter(pkg => dependencies[pkg]);
      if (matches.length > 0) {
        this.detectedInfo.frameworks[framework] = true;
        this.detectedInfo.confidence[framework] = matches.length / packages.length;
      }
    }

    // Database detection
    const databases = {
      'postgresql': ['pg', 'postgres'],
      'mysql': ['mysql2', 'mysql'],
      'mongodb': ['mongodb', 'mongoose'],
      'redis': ['redis', 'ioredis'],
      'sqlite': ['sqlite3', 'better-sqlite3']
    };

    for (const [db, packages] of Object.entries(databases)) {
      const matches = packages.filter(pkg => dependencies[pkg]);
      if (matches.length > 0) {
        this.detectedInfo.databases[db] = true;
        this.detectedInfo.confidence[db] = matches.length / packages.length;
      }
    }

    // Build tools detection
    const buildTools = {
      'webpack': ['webpack'],
      'vite': ['vite'],
      'rollup': ['rollup'],
      'parcel': ['parcel'],
      'esbuild': ['esbuild']
    };

    for (const [tool, packages] of Object.entries(buildTools)) {
      const matches = packages.filter(pkg => dependencies[pkg]);
      if (matches.length > 0) {
        this.detectedInfo.buildTools[tool] = true;
        this.detectedInfo.confidence[tool] = matches.length / packages.length;
      }
    }
  }

  async analyzePythonDependencies(requirementsContent) {
    const lines = requirementsContent.split('\n');
    const packages = lines.map(line => line.split('==')[0].split('>=')[0].split('<=')[0].trim());
    
    const frameworks = {
      'django': ['django'],
      'flask': ['flask'],
      'fastapi': ['fastapi'],
      'tornado': ['tornado']
    };

    for (const [framework, frameworkPackages] of Object.entries(frameworks)) {
      const matches = frameworkPackages.filter(pkg => packages.includes(pkg));
      if (matches.length > 0) {
        this.detectedInfo.frameworks[framework] = true;
        this.detectedInfo.confidence[framework] = matches.length / frameworkPackages.length;
      }
    }
  }

  async detectByStructure() {
    const dirs = await this.getProjectDirectories();
    
    // Frontend structure detection
    if (dirs.includes('src') && dirs.includes('public')) {
      this.detectedInfo.confidence.frontendStructure = 0.8;
    }
    
    // Backend structure detection
    if (dirs.includes('api') || dirs.includes('routes') || dirs.includes('controllers')) {
      this.detectedInfo.confidence.backendStructure = 0.8;
    }
    
    // Mobile structure detection
    if (dirs.includes('android') || dirs.includes('ios')) {
      this.detectedInfo.confidence.mobileStructure = 0.9;
    }
  }

  calculateConfidence() {
    // Calculate overall confidence scores
    const scores = Object.values(this.detectedInfo.confidence);
    const avgConfidence = scores.reduce((a, b) => a + b, 0) / scores.length;
    this.detectedInfo.overallConfidence = avgConfidence;
  }

  async generateProjectSummary() {
    const summaryPath = path.join(this.projectPath, 'shared-context', 'project-summary.md');
    
    let summary = `# Project Summary

> **IMPORTANT**: This file is automatically generated and updated by the Project Analysis Agent. It contains the current state of the project and should be referenced by all agents.

## Project Overview
- **Project Name**: ${path.basename(this.projectPath)}
- **Project Type**: ${this.detectedInfo.projectType || 'Unknown'}
- **Current Phase**: Development
- **Last Updated**: ${new Date().toISOString()}

## Technology Stack
### Detected Technologies
- **Primary Language**: ${Object.keys(this.detectedInfo.technologies).find(tech => this.detectedInfo.technologies[tech]) || 'Not detected'}
- **Frontend Framework**: ${Object.keys(this.detectedInfo.frameworks).find(fw => this.detectedInfo.frameworks[fw] && ['react', 'vue', 'angular', 'svelte'].includes(fw)) || 'None'}
- **Backend Framework**: ${Object.keys(this.detectedInfo.frameworks).find(fw => this.detectedInfo.frameworks[fw] && ['express', 'django', 'flask', 'fastapi'].includes(fw)) || 'None'}
- **Database**: ${Object.keys(this.detectedInfo.databases).find(db => this.detectedInfo.databases[db]) || 'None'}
- **Build Tools**: ${Object.keys(this.detectedInfo.buildTools).find(tool => this.detectedInfo.buildTools[tool]) || 'Not detected'}
- **Testing Framework**: Not detected
- **Deployment Platform**: Not configured

### Dependencies
\`\`\`json
{
  "runtime_dependencies": [],
  "dev_dependencies": [],
  "peer_dependencies": []
}
\`\`\`

## Project Structure
\`\`\`
${await this.generateProjectStructure()}
\`\`\`

## Key Features
- [Feature 1]
- [Feature 2]
- [Feature 3]

## Current Status
- **Active Branches**: [Git branches]
- **Recent Commits**: [Last 5 commits]
- **Open Issues**: [Count and types]
- **Test Coverage**: [Percentage if available]

## Configuration Files
- **Package Manager**: ${this.detectedInfo.technologies.javascript ? 'npm' : 'Not detected'}
- **Configuration Files**: [List of detected config files]
- **Environment Variables**: [List of .env files or config]

## Development Environment
- **Node Version**: [If applicable]
- **Python Version**: [If applicable]
- **Database Version**: [If applicable]
- **OS**: [Detected operating system]

## Next Steps
- [ ] [Task 1]
- [ ] [Task 2]
- [ ] [Task 3]

---
*This file is automatically maintained by the multi-agent system. Do not edit manually.*`;

    // Ensure shared-context directory exists
    const sharedContextDir = path.join(this.projectPath, 'shared-context');
    if (!fs.existsSync(sharedContextDir)) {
      fs.mkdirSync(sharedContextDir, { recursive: true });
    }

    fs.writeFileSync(summaryPath, summary);
    console.log(`📝 Project summary generated: ${summaryPath}`);
  }

  async generateProjectStructure() {
    const structure = await this.getProjectStructure(this.projectPath, '', 0, 3);
    return structure;
  }

  async getProjectStructure(dir, prefix, depth, maxDepth) {
    if (depth >= maxDepth) return '';
    
    const items = fs.readdirSync(dir);
    let structure = '';
    
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const itemPath = path.join(dir, item);
      const isLast = i === items.length - 1;
      const currentPrefix = isLast ? '└── ' : '├── ';
      const nextPrefix = isLast ? '    ' : '│   ';
      
      structure += `${prefix}${currentPrefix}${item}\n`;
      
      if (fs.statSync(itemPath).isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
        structure += await this.getProjectStructure(itemPath, prefix + nextPrefix, depth + 1, maxDepth);
      }
    }
    
    return structure;
  }

  async getProjectFiles() {
    const files = [];
    const scanDir = (dir) => {
      const items = fs.readdirSync(dir);
      for (const item of items) {
        const itemPath = path.join(dir, item);
        const stat = fs.statSync(itemPath);
        if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
          scanDir(itemPath);
        } else if (stat.isFile()) {
          files.push(path.relative(this.projectPath, itemPath));
        }
      }
    };
    scanDir(this.projectPath);
    return files;
  }

  async getProjectDirectories() {
    const dirs = [];
    const scanDir = (dir) => {
      const items = fs.readdirSync(dir);
      for (const item of items) {
        const itemPath = path.join(dir, item);
        const stat = fs.statSync(itemPath);
        if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
          dirs.push(item);
          scanDir(itemPath);
        }
      }
    };
    scanDir(this.projectPath);
    return dirs;
  }
}

// CLI usage
if (require.main === module) {
  const projectPath = process.argv[2] || process.cwd();
  const detector = new ProjectDetector(projectPath);
  detector.detect().then(info => {
    console.log('\n📊 Detection Results:');
    console.log(JSON.stringify(info, null, 2));
  }).catch(error => {
    console.error('❌ Detection failed:', error);
    process.exit(1);
  });
}

module.exports = ProjectDetector;
