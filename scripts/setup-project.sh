#!/bin/bash

# Multi-Agent System Project Setup Script
# Automatically detects project type and adapts the multi-agent system

set -e

PROJECT_PATH=${1:-$(pwd)}
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMPLATE_DIR="$(dirname "$SCRIPT_DIR")"

echo "🚀 Setting up multi-agent system for project: $PROJECT_PATH"

# Check if Node.js is available
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required but not installed. Please install Node.js first."
    exit 1
fi

# Copy template files to project if not already present
if [ ! -f "$PROJECT_PATH/agents-config.json" ]; then
    echo "📋 Copying template files to project..."
    cp -r "$TEMPLATE_DIR/agents" "$PROJECT_PATH/"
    cp -r "$TEMPLATE_DIR/shared-context" "$PROJECT_PATH/"
    cp "$TEMPLATE_DIR/agents-config.json" "$PROJECT_PATH/"
    cp "$TEMPLATE_DIR/workflow-templates.json" "$PROJECT_PATH/"
    cp "$TEMPLATE_DIR/agent-prompt-templates.md" "$PROJECT_PATH/"
    echo "✅ Template files copied"
else
    echo "ℹ️  Multi-agent system already initialized"
fi

# Run project detection
echo "🔍 Detecting project type and technology stack..."
node "$SCRIPT_DIR/detect-project.js" "$PROJECT_PATH"

# Run agent adaptation
echo "🔄 Adapting agents to project technology stack..."
node "$SCRIPT_DIR/adapt-agents.js" "$PROJECT_PATH"

# Create project-specific configuration
echo "⚙️  Creating project-specific configuration..."

# Create .gitignore entries for multi-agent system
if [ -f "$PROJECT_PATH/.gitignore" ]; then
    if ! grep -q "# Multi-Agent System" "$PROJECT_PATH/.gitignore"; then
        echo "" >> "$PROJECT_PATH/.gitignore"
        echo "# Multi-Agent System" >> "$PROJECT_PATH/.gitignore"
        echo "shared-context/project-summary.md" >> "$PROJECT_PATH/.gitignore"
        echo "shared-context/tech-stack.md" >> "$PROJECT_PATH/.gitignore"
        echo "shared-context/architecture-overview.md" >> "$PROJECT_PATH/.gitignore"
        echo "shared-context/api-contracts.md" >> "$PROJECT_PATH/.gitignore"
        echo "shared-context/coding-standards.md" >> "$PROJECT_PATH/.gitignore"
        echo "shared-context/security-checklist.md" >> "$PROJECT_PATH/.gitignore"
        echo "shared-context/project-detection.md" >> "$PROJECT_PATH/.gitignore"
    fi
fi

# Create package.json script if it exists
if [ -f "$PROJECT_PATH/package.json" ]; then
    # Add multi-agent scripts to package.json
    node -e "
    const fs = require('fs');
    const pkgPath = '$PROJECT_PATH/package.json';
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    
    if (!pkg.scripts) pkg.scripts = {};
    pkg.scripts['detect-project'] = 'node scripts/detect-project.js';
    pkg.scripts['adapt-agents'] = 'node scripts/adapt-agents.js';
    pkg.scripts['setup-agents'] = 'bash scripts/setup-project.sh';
    
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
    "
    echo "📦 Added multi-agent scripts to package.json"
fi

# Create README for multi-agent system
cat > "$PROJECT_PATH/MULTI_AGENT_SYSTEM.md" << 'EOF'
# Multi-Agent System

This project uses a multi-agent system for AI-assisted development. The system automatically adapts to your project's technology stack.

## Quick Start

1. **Detect Project**: `npm run detect-project`
2. **Adapt Agents**: `npm run adapt-agents`
3. **Setup System**: `npm run setup-agents`

## Available Agents

- **Backend Agents**: API Development, Authentication & Security, Database
- **Frontend Agents**: Code, Styling, Testing, UI/UX
- **Cross-Cutting Agents**: Data, DevOps, Documentation, Performance, Review
- **Project Resume Agent**: Project Analysis and Health Assessment

## Usage

The system automatically detects your project type and technology stack, then adapts the available agents and commands accordingly.

### For AI Assistants

1. Reference `shared-context/project-summary.md` for project information
2. Use appropriate agents based on the detected technology stack
3. Follow framework-specific patterns and best practices

### For Developers

1. Use the adapted commands and workflows
2. Follow the generated coding standards
3. Reference the security checklist for your stack

## Configuration

- **Project Detection**: Automatically detects technology stack
- **Agent Adaptation**: Commands adapt to your framework
- **Workflow Templates**: Pre-built workflows for common tasks
- **Shared Context**: Project-specific information and guidelines

## Files

- `agents-config.json`: Agent configurations
- `workflow-templates.json`: Available workflows
- `shared-context/`: Project-specific context files
- `agents/`: Agent command definitions

---

*This system automatically adapts to any project's technology stack and provides appropriate guidance and commands.*
EOF

echo "📚 Created multi-agent system documentation"

echo ""
echo "🎉 Multi-agent system setup complete!"
echo ""
echo "Next steps:"
echo "1. Review the generated project summary: shared-context/project-summary.md"
echo "2. Check the adapted agent commands in the agents/ directory"
echo "3. Use the appropriate workflows for your project type"
echo "4. Reference the coding standards and security checklist"
echo ""
echo "For AI assistants: Always reference shared-context/project-summary.md before starting any task."
