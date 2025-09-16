#!/usr/bin/env node

/**
 * Agent Adaptation System
 * Adapts agent commands and workflows based on detected technology stack
 */

const fs = require('fs');
const path = require('path');

class AgentAdapter {
  constructor(projectPath) {
    this.projectPath = projectPath;
    this.projectSummary = null;
    this.adaptationRules = null;
  }

  async adapt() {
    console.log('🔄 Adapting agents to project technology stack...');
    
    // Load project summary
    await this.loadProjectSummary();
    
    // Load adaptation rules
    await this.loadAdaptationRules();
    
    // Adapt agent commands
    await this.adaptAgentCommands();
    
    // Adapt workflows
    await this.adaptWorkflows();
    
    // Update agent configurations
    await this.updateAgentConfigs();
    
    console.log('✅ Agent adaptation complete!');
  }

  async loadProjectSummary() {
    const summaryPath = path.join(this.projectPath, 'shared-context', 'project-summary.md');
    if (fs.existsSync(summaryPath)) {
      const content = fs.readFileSync(summaryPath, 'utf8');
      this.projectSummary = this.parseProjectSummary(content);
    } else {
      console.warn('⚠️  Project summary not found. Run project detection first.');
      process.exit(1);
    }
  }

  parseProjectSummary(content) {
    const summary = {};
    const lines = content.split('\n');
    
    for (const line of lines) {
      if (line.includes('**Project Type**:')) {
        summary.projectType = line.split('**Project Type**:')[1].trim();
      } else if (line.includes('**Primary Language**:')) {
        summary.primaryLanguage = line.split('**Primary Language**:')[1].trim();
      } else if (line.includes('**Frontend Framework**:')) {
        summary.frontendFramework = line.split('**Frontend Framework**:')[1].trim();
      } else if (line.includes('**Backend Framework**:')) {
        summary.backendFramework = line.split('**Backend Framework**:')[1].trim();
      } else if (line.includes('**Database**:')) {
        summary.database = line.split('**Database**:')[1].trim();
      } else if (line.includes('**Build Tools**:')) {
        summary.buildTools = line.split('**Build Tools**:')[1].trim();
      }
    }
    
    return summary;
  }

  async loadAdaptationRules() {
    const rulesPath = path.join(__dirname, '..', 'workflow-templates.json');
    if (fs.existsSync(rulesPath)) {
      const content = fs.readFileSync(rulesPath, 'utf8');
      const data = JSON.parse(content);
      this.adaptationRules = data.adaptation_rules || {};
    }
  }

  async adaptAgentCommands() {
    const agentDirs = ['backend', 'frontend', 'cross', 'project-resume'];
    
    for (const agentDir of agentDirs) {
      const commandsPath = path.join(this.projectPath, 'agents', agentDir, 'commands.md');
      if (fs.existsSync(commandsPath)) {
        await this.adaptCommandsFile(commandsPath, agentDir);
      }
    }
  }

  async adaptCommandsFile(commandsPath, agentType) {
    let content = fs.readFileSync(commandsPath, 'utf8');
    
    // Add technology-specific commands based on detected stack
    const techCommands = this.generateTechSpecificCommands(agentType);
    
    if (techCommands) {
      content += '\n\n## Technology-Specific Commands\n\n';
      content += techCommands;
    }
    
    fs.writeFileSync(commandsPath, content);
    console.log(`📝 Updated commands for ${agentType} agent`);
  }

  generateTechSpecificCommands(agentType) {
    const commands = [];
    
    if (agentType === 'frontend') {
      if (this.projectSummary.frontendFramework === 'React') {
        commands.push(
          '### React Commands',
          '- `create-react-component` - Create a new React component',
          '- `add-hooks` - Add React hooks to component',
          '- `implement-context` - Implement React Context API',
          '- `add-routing` - Add React Router configuration',
          '- `create-react-tests` - Create React component tests'
        );
      } else if (this.projectSummary.frontendFramework === 'Vue') {
        commands.push(
          '### Vue Commands',
          '- `create-vue-component` - Create a new Vue component',
          '- `add-composition-api` - Add Vue Composition API',
          '- `implement-pinia` - Implement Pinia state management',
          '- `add-routing` - Add Vue Router configuration',
          '- `create-vue-tests` - Create Vue component tests'
        );
      } else if (this.projectSummary.frontendFramework === 'Angular') {
        commands.push(
          '### Angular Commands',
          '- `create-angular-component` - Create a new Angular component',
          '- `add-services` - Add Angular services',
          '- `implement-routing` - Implement Angular routing',
          '- `add-ngrx` - Add NgRx state management',
          '- `create-angular-tests` - Create Angular component tests'
        );
      }
    } else if (agentType === 'backend') {
      if (this.projectSummary.backendFramework === 'Express') {
        commands.push(
          '### Express Commands',
          '- `create-express-route` - Create a new Express route',
          '- `add-middleware` - Add Express middleware',
          '- `implement-auth` - Implement authentication',
          '- `add-validation` - Add request validation',
          '- `create-express-tests` - Create Express route tests'
        );
      } else if (this.projectSummary.backendFramework === 'Django') {
        commands.push(
          '### Django Commands',
          '- `create-django-view` - Create a new Django view',
          '- `add-django-model` - Add Django model',
          '- `implement-django-auth` - Implement Django authentication',
          '- `add-django-forms` - Add Django forms',
          '- `create-django-tests` - Create Django tests'
        );
      } else if (this.projectSummary.backendFramework === 'Flask') {
        commands.push(
          '### Flask Commands',
          '- `create-flask-route` - Create a new Flask route',
          '- `add-flask-blueprint` - Add Flask blueprint',
          '- `implement-flask-auth` - Implement Flask authentication',
          '- `add-flask-forms` - Add Flask forms',
          '- `create-flask-tests` - Create Flask tests'
        );
      }
    }
    
    return commands.join('\n');
  }

  async adaptWorkflows() {
    const workflowPath = path.join(this.projectPath, 'workflow-templates.json');
    if (fs.existsSync(workflowPath)) {
      const content = fs.readFileSync(workflowPath, 'utf8');
      const data = JSON.parse(content);
      
      // Add technology-specific workflows
      const techWorkflows = this.generateTechSpecificWorkflows();
      if (techWorkflows) {
        data.workflows = { ...data.workflows, ...techWorkflows };
      }
      
      fs.writeFileSync(workflowPath, JSON.stringify(data, null, 2));
      console.log('📝 Updated workflow templates');
    }
  }

  generateTechSpecificWorkflows() {
    const workflows = {};
    
    if (this.projectSummary.frontendFramework === 'React') {
      workflows['react_component_development'] = {
        "name": "React Component Development",
        "description": "Workflow for developing React components",
        "phases": [
          {
            "name": "Component Planning",
            "agents": ["frontend"],
            "commands": ["analyze-requirements", "design-component-interface"],
            "outputs": ["Component specification", "Props interface"]
          },
          {
            "name": "Component Implementation",
            "agents": ["frontend"],
            "commands": ["create-react-component", "add-hooks", "implement-state"],
            "outputs": ["React component", "Hooks implementation"]
          },
          {
            "name": "Testing & Documentation",
            "agents": ["frontend"],
            "commands": ["create-react-tests", "add-storybook-story", "update-documentation"],
            "outputs": ["Component tests", "Storybook story", "Documentation"]
          }
        ]
      };
    }
    
    return workflows;
  }

  async updateAgentConfigs() {
    const configPath = path.join(this.projectPath, 'agents-config.json');
    if (fs.existsSync(configPath)) {
      const content = fs.readFileSync(configPath, 'utf8');
      const config = JSON.parse(content);
      
      // Update agent configurations based on detected technology
      this.updateAgentConfigurations(config);
      
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
      console.log('📝 Updated agent configurations');
    }
  }

  updateAgentConfigurations(config) {
    // Update technology lists based on detected stack
    for (const agentCategory of Object.values(config.agents)) {
      for (const agent of Object.values(agentCategory)) {
        if (agent.technologies && agent.technologies.includes('Technology Agnostic - Adapts to project stack')) {
          agent.technologies = this.generateTechnologyList();
        }
      }
    }
  }

  generateTechnologyList() {
    const technologies = [];
    
    if (this.projectSummary.primaryLanguage) {
      technologies.push(this.projectSummary.primaryLanguage);
    }
    if (this.projectSummary.frontendFramework && this.projectSummary.frontendFramework !== 'None') {
      technologies.push(this.projectSummary.frontendFramework);
    }
    if (this.projectSummary.backendFramework && this.projectSummary.backendFramework !== 'None') {
      technologies.push(this.projectSummary.backendFramework);
    }
    if (this.projectSummary.database && this.projectSummary.database !== 'None') {
      technologies.push(this.projectSummary.database);
    }
    if (this.projectSummary.buildTools && this.projectSummary.buildTools !== 'Not detected') {
      technologies.push(this.projectSummary.buildTools);
    }
    
    return technologies.length > 0 ? technologies : ['Technology Agnostic - Adapts to project stack'];
  }
}

// CLI usage
if (require.main === module) {
  const projectPath = process.argv[2] || process.cwd();
  const adapter = new AgentAdapter(projectPath);
  adapter.adapt().catch(error => {
    console.error('❌ Adaptation failed:', error);
    process.exit(1);
  });
}

module.exports = AgentAdapter;
