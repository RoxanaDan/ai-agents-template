# Multi-Agent System Template

A comprehensive, technology-agnostic template for AI agents that automatically adapts to any project's technology stack. This template provides specialized agents for different aspects of development, from frontend and backend to DevOps and project management.

## 🚀 Features

- **Technology Agnostic**: Automatically detects and adapts to any technology stack
- **Auto-Adaptation**: Agents automatically adjust commands and workflows based on detected frameworks
- **Comprehensive Coverage**: 200+ specialized commands across all development domains
- **Dynamic Context**: Project-specific information automatically generated and maintained
- **Modern Tech Stack**: Always uses the latest versions and best practices
- **Quality Assurance**: Built-in review and testing capabilities
- **Security Focus**: Comprehensive security checklists and guidelines

## 📁 Template Structure

```
ai-agents-template/
├── agents/
│   ├── backend/                    # Backend development agents
│   │   ├── api/                    # API development commands
│   │   ├── auth-security/          # Authentication & security commands
│   │   ├── database/               # Database management commands
│   │   └── commands.md             # All backend commands
│   ├── frontend/                   # Frontend development agents
│   │   ├── code/                   # Frontend code commands
│   │   ├── styling/                # CSS and styling commands
│   │   ├── testing/                # Testing commands
│   │   ├── ui-ux/                  # UI/UX design commands
│   │   └── commands.md             # All frontend commands
│   ├── cross/                      # Cross-cutting concerns
│   │   ├── data/                   # Data processing commands
│   │   ├── devops/                 # DevOps and infrastructure commands
│   │   ├── documentation/          # Documentation commands
│   │   ├── performance/            # Performance optimization commands
│   │   ├── review/                 # Code review and QA commands
│   │   └── commands.md             # All cross-cutting commands
│   └── project-resume/             # Project analysis
│       ├── commands/               # Project analysis commands
│       └── commands.md             # All project resume commands
├── shared-context/                 # Dynamic project context
│   ├── project-summary.md          # Auto-generated project summary
│   ├── architecture-overview.md    # Project architecture documentation
│   ├── api-contracts.md           # API specifications
│   ├── coding-standards.md        # Technology-specific coding standards
│   ├── tech-stack.md              # Detected technology stack
│   ├── security-checklist.md      # Security requirements checklist
│   └── project-detection.md       # Project detection patterns
├── scripts/                        # Automation scripts
│   ├── detect-project.js          # Project detection system
│   ├── adapt-agents.js            # Agent adaptation system
│   └── setup-project.sh           # Project setup script
├── agents-config.json             # Agent configuration and specializations
├── agent-prompt-templates.md      # AI prompt templates for each agent
├── workflow-templates.json        # Pre-built workflow templates
├── usage-examples.md              # Detailed usage examples
└── README.md                      # This file
```

## 🤖 Available Agents

### Backend Agents

#### API Development Agent
- **Specializations**: API Design, REST APIs, GraphQL, API Integration, API Security, API Documentation
- **Adaptation**: Automatically adapts to Express, Django, Flask, Spring Boot, ASP.NET Core, etc.
- **Key Commands**: `create-api-endpoint`, `add-request-validation`, `implement-api-documentation`

#### Authentication & Security Agent
- **Specializations**: Authentication, Authorization, Security Hardening, Encryption, Vulnerability Prevention, Compliance
- **Adaptation**: Adapts to JWT, OAuth, Passport.js, Spring Security, ASP.NET Identity, etc.
- **Key Commands**: `implement-authentication`, `add-authorization-system`, `implement-encryption`

#### Database Agent
- **Specializations**: Database Design, Query Optimization, Data Modeling, Migrations, Performance Tuning, Data Security
- **Adaptation**: Adapts to PostgreSQL, MySQL, MongoDB, Redis, Elasticsearch, etc.
- **Key Commands**: `create-database-schema`, `optimize-database-queries`, `add-database-encryption`

### Frontend Agents

#### Frontend Code Agent
- **Specializations**: Component Development, State Management, Framework Patterns, Code Quality, Performance, TypeScript
- **Adaptation**: Automatically adapts to React, Vue, Angular, Svelte, etc.
- **Key Commands**: `create-ui-component`, `add-component-props`, `implement-state-management`

#### Styling Agent
- **Specializations**: CSS Architecture, Responsive Design, Theming, Design Systems, Performance, Accessibility
- **Adaptation**: Adapts to Tailwind CSS, Bootstrap, Material-UI, Styled Components, etc.
- **Key Commands**: `setup-css-framework`, `add-responsive-design`, `implement-dark-mode`

#### Testing Agent
- **Specializations**: Unit Testing, Integration Testing, E2E Testing, Visual Testing, Test Automation, Quality Assurance
- **Adaptation**: Adapts to Jest, Vitest, Cypress, Playwright, Testing Library, etc.
- **Key Commands**: `create-unit-tests`, `add-integration-tests`, `setup-e2e-testing`

#### UI/UX Agent
- **Specializations**: UI Design, UX Research, Accessibility, Design Systems, User Testing, Prototyping
- **Adaptation**: Adapts to web, mobile, desktop platforms
- **Key Commands**: `create-wireframes`, `add-accessibility-features`, `optimize-user-experience`

### Cross-Cutting Agents

#### Data Processing Agent
- **Specializations**: Data Pipelines, ETL Processes, Data Analytics, Data Warehousing, ML Pipelines, Data Quality
- **Adaptation**: Adapts to Python, Apache Airflow, Apache Spark, Pandas, etc.
- **Key Commands**: `setup-data-pipeline`, `implement-etl-process`, `add-data-validation`

#### DevOps Agent
- **Specializations**: Infrastructure as Code, CI/CD Pipelines, Containerization, Cloud Platforms, Monitoring, Security
- **Adaptation**: Adapts to Docker, Kubernetes, Terraform, AWS, Azure, GCP, etc.
- **Key Commands**: `setup-docker`, `setup-kubernetes`, `setup-ci-cd-pipeline`

#### Documentation Agent
- **Specializations**: Technical Writing, API Documentation, User Guides, Process Documentation, Knowledge Management, Content Strategy
- **Adaptation**: Adapts to Markdown, GitBook, Docusaurus, Sphinx, JSDoc, Swagger, etc.
- **Key Commands**: `create-api-documentation`, `create-architecture-docs`, `setup-documentation-site`

#### Performance Agent
- **Specializations**: Performance Optimization, Load Testing, Caching Strategies, Scalability, Monitoring, Bottleneck Analysis
- **Adaptation**: Adapts to frontend, backend, database, and infrastructure optimization
- **Key Commands**: `conduct-performance-audit`, `optimize-bundle-size`, `add-performance-monitoring`

#### Review Agent
- **Specializations**: Code Review, Security Auditing, Quality Assurance, Architecture Review, Best Practices, Technical Debt
- **Adaptation**: Adapts to any technology stack and quality tools
- **Key Commands**: `conduct-code-review`, `review-security-vulnerabilities`, `assess-code-quality`

### Project Resume Agent

#### Project Analysis Agent
- **Specializations**: Project Analysis, Code Quality Assessment, Architecture Review, Health Assessment, Technology Detection, Recommendation Engine
- **Adaptation**: Automatically detects and analyzes any project type
- **Key Commands**: `analyze-project-structure`, `detect-technology-stack`, `assess-project-health`

## 🛠️ Quick Start

### 1. Setup
```bash
# Copy the template to your project
cp -r ai-agents-template/ your-project/

# Navigate to your project
cd your-project

# Run the setup script
bash scripts/setup-project.sh
```

### 2. Automatic Project Detection
The system automatically:
- Detects your project type and technology stack
- Adapts agent commands to your frameworks
- Generates project-specific context files
- Updates workflows for your technology stack

### 3. Manual Detection (if needed)
```bash
# Detect project type and technology stack
npm run detect-project

# Adapt agents to detected technology
npm run adapt-agents

# Full setup
npm run setup-agents
```

## 📋 Workflow Examples

### New Feature Development
```json
{
  "workflow": "new_feature_development",
  "phases": [
    "Planning & Analysis",
    "Backend Development", 
    "Frontend Development",
    "Testing & Quality",
    "Deployment & Monitoring"
  ]
}
```

### Technology Migration
```json
{
  "workflow": "technology_migration",
  "phases": [
    "Migration Planning",
    "Preparation",
    "Incremental Migration",
    "Validation & Testing",
    "Deployment & Cleanup"
  ]
}
```

### Project Initialization
```json
{
  "workflow": "project_initialization",
  "phases": [
    "Project Analysis",
    "Technology Setup",
    "Initial Implementation",
    "Quality Assurance"
  ]
}
```

## 🎯 Technology Detection

### Supported Project Types
- **Web Applications**: React, Vue, Angular, Svelte, Express, Django, Flask, etc.
- **Mobile Applications**: React Native, Flutter, Xamarin, native iOS/Android
- **Desktop Applications**: Electron, Tauri, Flutter Desktop, native apps
- **API Services**: REST APIs, GraphQL, microservices
- **Data Science**: Jupyter notebooks, ML pipelines, analytics
- **Infrastructure**: Terraform, Kubernetes, Docker, cloud platforms

### Detection Methods
1. **File Pattern Analysis**: Detects project type from file structure
2. **Dependency Analysis**: Identifies frameworks and libraries
3. **Code Structure Analysis**: Examines directory structure and patterns
4. **Configuration Analysis**: Checks for framework-specific config files
5. **Confidence Scoring**: Calculates confidence scores for each detection

## 🔧 Customization

### Adding New Commands
1. Edit the appropriate `commands.md` file in the agents directory
2. Add your command with description and technology-specific notes
3. Run `npm run adapt-agents` to update the system

### Creating Custom Workflows
1. Define workflow phases in `workflow-templates.json`
2. Specify agents and commands for each phase
3. Add technology-specific adaptations
4. Test with your project

### Agent Specialization
1. Update `agents-config.json` with your specific needs
2. Modify `agent-prompt-templates.md` for your context
3. Add project-specific commands
4. Update shared-context files

## 📚 Usage Examples

### Example 1: React Project
```markdown
# System automatically detects React project
# Agents adapt to React patterns and commands

# Use Frontend Code Agent
Commands: create-react-component, add-hooks, implement-context

# Use Styling Agent  
Commands: setup-tailwind, add-responsive-design, implement-dark-mode

# Use Testing Agent
Commands: create-react-tests, setup-testing-library, add-storybook
```

### Example 2: Node.js API
```markdown
# System automatically detects Node.js/Express project
# Agents adapt to Express patterns and commands

# Use Backend API Agent
Commands: create-express-route, add-middleware, implement-auth

# Use Database Agent
Commands: setup-mongodb, add-mongoose-models, implement-migrations

# Use DevOps Agent
Commands: setup-docker, add-ci-cd, configure-monitoring
```

### Example 3: Python Django Project
```markdown
# System automatically detects Django project
# Agents adapt to Django patterns and commands

# Use Backend Agent
Commands: create-django-view, add-django-model, implement-django-auth

# Use Database Agent
Commands: setup-postgresql, add-django-migrations, optimize-queries

# Use Documentation Agent
Commands: create-django-docs, setup-sphinx, add-api-documentation
```

## 🚨 Best Practices

### Agent Selection
- Choose agents based on task domain and detected technology
- Use multiple agents for complex tasks
- Follow workflow templates for common scenarios
- Let the system auto-adapt to your technology stack

### Context Management
- Keep shared-context files updated
- Reference project-summary.md before starting tasks
- Use technology-specific patterns and best practices
- Update context when making significant changes

### Quality Assurance
- Always include testing commands
- Use review agents for validation
- Follow security checklists for your technology stack
- Document decisions and implementations

### Iterative Improvement
- Start with basic implementation
- Use review agents to identify improvements
- Iterate based on feedback and testing
- Let the system adapt as your project evolves

## 🔍 Troubleshooting

### Common Issues
- **Agent not understanding context**: Run `npm run detect-project` to update context
- **Commands not working**: Check if agents are adapted to your technology stack
- **Workflow inefficiency**: Customize workflows for your specific project type
- **Technology not detected**: Manually update shared-context files

### Getting Help
1. Use the project-resume agent for project analysis
2. Check `shared-context/project-summary.md` for current project state
3. Review `workflow-templates.json` for available workflows
4. Run `npm run adapt-agents` to refresh agent adaptations

## 📄 License

This template is provided as-is for educational and development purposes. Feel free to modify and adapt it for your specific needs.

## 🤝 Contributing

To improve this template:
1. Add new commands to appropriate agent files
2. Create new workflow templates
3. Improve prompt templates
4. Add more technology detection patterns
5. Update documentation

## 📞 Support

For questions or issues:
1. Check the usage examples
2. Review the workflow templates
3. Update your shared-context files
4. Run the detection and adaptation scripts

---

**Happy Coding!** 🚀

This template provides a solid foundation for AI-assisted development that automatically adapts to any project's technology stack. The system learns your project and provides appropriate guidance and commands for your specific frameworks and tools.