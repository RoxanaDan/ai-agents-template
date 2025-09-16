# Getting Started with AI Agents Template

## 🚀 Quick Setup

### 1. Initial Project Analysis
**First step for any new project**: Run the project analysis command to generate the project summary.

```markdown
Use the Project Resume Agent with command: `generate-project-summary`
```

This will:
- Analyze your project structure
- Identify technologies and frameworks
- Detect dependencies and configurations
- Generate a comprehensive `project-summary.md` file
- Update all shared-context files with project-specific information

### 2. Update Shared Context
After running `generate-project-summary`, the following files will be populated:
- `shared-context/project-summary.md` - **Primary reference for all agents**
- `shared-context/tech-stack.md` - Technology stack details
- `shared-context/architecture-overview.md` - System architecture
- `shared-context/api-contracts.md` - API specifications
- `shared-context/coding-standards.md` - Coding conventions
- `shared-context/security-checklist.md` - Security requirements

### 3. Choose Your Agents
Select agents based on your project type:

**Full-stack projects**: All agents
**Frontend-only**: Frontend + Cross-cutting + Project Resume
**Backend-only**: Backend + Cross-cutting + Project Resume
**Mobile apps**: Frontend + Cross-cutting + Project Resume

## 📋 When to Update Project Summary

### Automatic Updates
The `project-summary.md` should be updated whenever:

1. **New dependencies added** - Run `generate-project-summary` after `npm install` or `yarn add`
2. **Configuration changes** - After modifying webpack, babel, eslint, or other config files
3. **Architecture changes** - When adding new services, databases, or major refactoring
4. **Technology upgrades** - After updating major framework versions
5. **New features added** - When adding significant new functionality

### Manual Updates
Update specific sections when:

1. **API changes** - Update `api-contracts.md` when adding/modifying endpoints
2. **Security updates** - Update `security-checklist.md` when implementing security measures
3. **Coding standards** - Update `coding-standards.md` when establishing new conventions
4. **Architecture changes** - Update `architecture-overview.md` for major structural changes

## 🔄 Workflow Integration

### Daily Development
1. **Start with project summary** - Always reference `project-summary.md` before starting tasks
2. **Use appropriate agents** - Select agents based on task type
3. **Update as needed** - Run `generate-project-summary` when significant changes occur

### Weekly Maintenance
1. **Review project summary** - Ensure it's up to date
2. **Update shared context** - Refresh any outdated information
3. **Validate agent context** - Ensure agents have current project information

### Major Changes
1. **Run full analysis** - Use `generate-project-summary` for major updates
2. **Update all context files** - Refresh shared-context files
3. **Validate workflows** - Ensure workflows still align with project structure

## 🎯 Best Practices

### For AI Agents
1. **Always reference project summary** before starting any task
2. **Use project-specific technologies** identified in the summary
3. **Follow established patterns** and conventions
4. **Update summary** when making significant changes

### For Developers
1. **Run analysis regularly** - Especially after major changes
2. **Keep context files updated** - Maintain accurate project information
3. **Use consistent commands** - Follow the established command patterns
4. **Document changes** - Update relevant context files when making changes

## 📚 Command Reference

### Primary Commands
- `generate-project-summary` - **Most important** - Generate/update project analysis
- `analyze-project-structure` - Analyze project architecture
- `assess-project-health` - Evaluate project quality and health

### Update Triggers
Run `generate-project-summary` when:
- Adding new dependencies
- Changing build configuration
- Updating framework versions
- Adding new services or databases
- Major refactoring or architecture changes

### Context Updates
Update specific files when:
- API changes → `api-contracts.md`
- Security changes → `security-checklist.md`
- Architecture changes → `architecture-overview.md`
- Coding standards → `coding-standards.md`

## 🚨 Common Issues

### Project Summary Outdated
**Problem**: Agents using outdated project information
**Solution**: Run `generate-project-summary` to refresh analysis

### Missing Context
**Problem**: Agents don't understand project structure
**Solution**: Ensure `project-summary.md` is complete and up-to-date

### Inconsistent Commands
**Problem**: Agents using wrong technologies or patterns
**Solution**: Update shared-context files with current project details

## 🔧 Customization

### Adding New Commands
1. Edit appropriate `commands.md` file
2. Add command with clear description
3. Update agent prompts if needed
4. Test with your AI assistant

### Creating Custom Workflows
1. Define workflow in `workflow-templates.json`
2. Specify agents and commands
3. Add parameters and outputs
4. Test with your project

### Project-Specific Context
1. Update `shared-context` files with your specific information
2. Modify agent prompts for your technology stack
3. Add project-specific commands
4. Customize workflows for your needs

---

## 🎉 You're Ready!

With the project summary generated and shared-context files updated, your AI agents will have comprehensive understanding of your project and can provide much more accurate and relevant assistance.

**Next Steps**:
1. Run `generate-project-summary` to analyze your current project
2. Review the generated `project-summary.md`
3. Start using agents with confidence that they understand your project context
4. Update the summary regularly as your project evolves
