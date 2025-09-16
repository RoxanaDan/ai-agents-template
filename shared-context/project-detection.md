# Project Detection & Adaptation System

This file contains the project detection and adaptation logic for the multi-agent system.

## Detection Patterns

### File-Based Detection
```json
{
  "web_application": {
    "indicators": [
      "package.json",
      "requirements.txt", 
      "composer.json",
      "Cargo.toml",
      "go.mod",
      "pom.xml",
      "build.gradle"
    ],
    "confidence_threshold": 0.7
  },
  "mobile_application": {
    "indicators": [
      "android/",
      "ios/",
      "pubspec.yaml",
      "react-native",
      "flutter",
      "xamarin"
    ],
    "confidence_threshold": 0.8
  },
  "api_service": {
    "indicators": [
      "api/",
      "routes/",
      "controllers/",
      "endpoints/",
      "swagger",
      "openapi",
      "graphql"
    ],
    "confidence_threshold": 0.6
  }
}
```

### Technology Detection
```json
{
  "languages": {
    "javascript": ["package.json", "*.js", "*.jsx"],
    "typescript": ["tsconfig.json", "*.ts", "*.tsx"],
    "python": ["requirements.txt", "*.py", "setup.py"],
    "java": ["pom.xml", "build.gradle", "*.java"],
    "csharp": ["*.csproj", "*.sln", "*.cs"],
    "go": ["go.mod", "*.go"],
    "rust": ["Cargo.toml", "*.rs"],
    "php": ["composer.json", "*.php"]
  },
  "frameworks": {
    "react": ["react", "react-dom"],
    "vue": ["vue", "@vue/cli"],
    "angular": ["@angular/core"],
    "express": ["express"],
    "django": ["django"],
    "flask": ["flask"],
    "spring": ["spring-boot"],
    "aspnet": ["microsoft.aspnetcore"]
  },
  "databases": {
    "postgresql": ["pg", "postgres"],
    "mysql": ["mysql2", "mysql"],
    "mongodb": ["mongodb", "mongoose"],
    "redis": ["redis", "ioredis"],
    "sqlite": ["sqlite3", "better-sqlite3"]
  }
}
```

## Adaptation Rules

### Agent Activation
```json
{
  "web_application": {
    "required_agents": ["orchestrator", "project-resume"],
    "conditional_agents": {
      "frontend": "if frontend_framework_detected",
      "backend": "if backend_framework_detected", 
      "database": "if database_detected"
    }
  },
  "mobile_application": {
    "required_agents": ["orchestrator", "project-resume", "frontend"],
    "conditional_agents": {
      "backend": "if api_endpoints_detected"
    }
  }
}
```

### Command Adaptation
```json
{
  "react": {
    "frontend_commands": [
      "create-react-component",
      "add-hooks",
      "implement-context",
      "add-routing"
    ]
  },
  "vue": {
    "frontend_commands": [
      "create-vue-component", 
      "add-composition-api",
      "implement-pinia",
      "add-routing"
    ]
  },
  "express": {
    "backend_commands": [
      "create-express-route",
      "add-middleware",
      "implement-auth",
      "add-validation"
    ]
  }
}
```

## Detection Process

1. **File System Scan**: Scan project directory for known file patterns
2. **Dependency Analysis**: Analyze package.json, requirements.txt, etc.
3. **Code Structure Analysis**: Examine directory structure and naming conventions
4. **Configuration Analysis**: Check for framework-specific config files
5. **Confidence Scoring**: Calculate confidence scores for each detection
6. **Adaptation Application**: Apply appropriate agent and command adaptations

## Auto-Update Triggers

- New files added to project
- Dependencies updated
- Configuration files modified
- Project structure changes
- Manual detection request

---
*This system automatically adapts the multi-agent system to any project's technology stack.*
