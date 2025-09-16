# AI Agents Template Usage Examples

## Getting Started

### 1. Project Setup
```bash
# Copy the template to your project
cp -r ai-agents-template/ your-project/

# Update the configuration for your project
# Edit agents-config.json with your specific tech stack
# Update shared-context files with your project details
```

### 2. Agent Selection
Choose the appropriate agent based on your task:
- **Backend tasks**: API, Auth/Security, Database agents
- **Frontend tasks**: Code, Styling, Testing, UI/UX agents
- **Cross-cutting tasks**: Data, DevOps, Documentation, Performance, Review agents
- **Project analysis**: Project Resume agent

## Common Usage Scenarios

### Scenario 1: Adding a New Feature

**Task**: Add user profile management with avatar upload

**Agent Workflow**:
1. **Project Resume Agent**: Analyze current project structure
2. **Backend API Agent**: Create user profile endpoints
3. **Backend Database Agent**: Design profile data schema
4. **Frontend Code Agent**: Create profile components
5. **Frontend UI/UX Agent**: Design profile interface
6. **Frontend Testing Agent**: Write component tests
7. **Cross Review Agent**: Conduct code review

**Commands Used**:
```markdown
# Project Resume
- analyze-project-structure
- assess-project-health

# Backend
- create-rest-endpoint
- add-request-validation
- create-database-schema
- add-file-upload-handling

# Frontend
- create-react-component
- add-file-upload-ui
- implement-form-validation
- create-unit-tests

# Cross-cutting
- conduct-code-review
- add-security-headers
```

### Scenario 2: Performance Optimization

**Task**: Improve application loading speed

**Agent Workflow**:
1. **Performance Agent**: Conduct performance audit
2. **Frontend Code Agent**: Optimize bundle size
3. **Backend Database Agent**: Optimize queries
4. **DevOps Agent**: Set up CDN and caching
5. **Review Agent**: Validate improvements

**Commands Used**:
```markdown
# Performance Analysis
- conduct-performance-audit
- measure-bundle-size
- analyze-slow-queries

# Frontend Optimization
- optimize-bundle-size
- implement-code-splitting
- add-image-optimization

# Backend Optimization
- optimize-database-queries
- implement-caching-layer

# Infrastructure
- implement-cdn
- add-compression
- setup-performance-monitoring
```

### Scenario 3: Security Hardening

**Task**: Implement comprehensive security measures

**Agent Workflow**:
1. **Security Agent**: Conduct security audit
2. **Auth Agent**: Implement JWT and 2FA
3. **Database Agent**: Add encryption
4. **DevOps Agent**: Configure security headers
5. **Review Agent**: Validate security implementation

**Commands Used**:
```markdown
# Security Assessment
- implement-security-audit
- review-security-vulnerabilities

# Authentication
- implement-jwt-auth
- add-multi-factor-auth
- implement-rbac

# Data Protection
- implement-encryption
- add-database-encryption
- add-input-sanitization

# Infrastructure Security
- add-security-headers
- implement-csrf-protection
- setup-secrets-management
```

## Agent-Specific Examples

### Backend API Agent Example

**Prompt Template**:
```
You are an API Development Agent for a Node.js/Express application with PostgreSQL database.

Current Task: Create a REST API endpoint for managing user profiles

Available Commands:
- create-rest-endpoint
- add-request-validation
- add-response-formatting
- implement-pagination

Please provide:
1. Endpoint structure and routes
2. Request/response validation
3. Database integration code
4. Error handling
5. API documentation
```

### Frontend Code Agent Example

**Prompt Template**:
```
You are a Frontend Code Agent for a React/TypeScript application with Redux state management.

Current Task: Create a reusable user profile component

Available Commands:
- create-react-component
- add-component-props
- implement-state-management
- add-form-validation

Please provide:
1. Component structure and props interface
2. State management integration
3. Form validation logic
4. Styling approach
5. Unit tests
```

### DevOps Agent Example

**Prompt Template**:
```
You are a DevOps Agent for a Docker/Kubernetes deployment on AWS.

Current Task: Set up CI/CD pipeline for automated deployment

Available Commands:
- setup-github-actions
- setup-docker
- setup-kubernetes
- add-monitoring

Please provide:
1. GitHub Actions workflow
2. Docker configuration
3. Kubernetes manifests
4. Monitoring setup
5. Deployment strategy
```

## Workflow Templates Usage

### Using Predefined Workflows

**New Feature Development**:
```json
{
  "workflow": "new_feature_development",
  "parameters": {
    "feature_name": "User Notifications",
    "complexity": "medium",
    "timeline": "2 weeks"
  }
}
```

**Performance Optimization**:
```json
{
  "workflow": "performance_optimization",
  "parameters": {
    "target_metrics": {
      "load_time": "< 2s",
      "bundle_size": "< 500KB"
    },
    "priority": "high"
  }
}
```

### Custom Workflow Creation

```json
{
  "custom_workflow": {
    "name": "Mobile App Integration",
    "phases": [
      {
        "name": "API Design",
        "agents": ["backend"],
        "commands": ["create-rest-endpoint", "add-api-documentation"]
      },
      {
        "name": "Mobile UI",
        "agents": ["frontend"],
        "commands": ["create-react-component", "add-responsive-design"]
      },
      {
        "name": "Testing",
        "agents": ["frontend", "cross"],
        "commands": ["create-unit-tests", "add-integration-tests"]
      }
    ]
  }
}
```

## Best Practices

### 1. Agent Selection
- Choose agents based on task domain
- Use multiple agents for complex tasks
- Follow the workflow templates for common scenarios

### 2. Context Management
- Keep shared-context files updated
- Provide specific project information
- Include relevant technical constraints

### 3. Command Usage
- Use specific commands from the agent's command list
- Combine multiple commands for comprehensive solutions
- Follow the command sequence in workflows

### 4. Quality Assurance
- Always include testing commands
- Use review agents for validation
- Document decisions and implementations

### 5. Iterative Improvement
- Start with basic implementation
- Use review agents to identify improvements
- Iterate based on feedback and testing

## Troubleshooting

### Common Issues

**Agent Not Understanding Context**:
- Update shared-context files
- Provide more specific project information
- Use the project-resume agent for analysis

**Commands Not Working**:
- Check command syntax and availability
- Ensure proper agent selection
- Verify project context is complete

**Workflow Inefficiency**:
- Customize workflows for your project
- Remove unnecessary steps
- Add project-specific validation

### Getting Help

1. Use the project-resume agent for project analysis
2. Check the agents-config.json for available commands
3. Review workflow-templates.json for common patterns
4. Update shared-context files with missing information
