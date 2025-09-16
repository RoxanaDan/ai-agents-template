# Command Execution Engine

## Execution Method: Template-Based Prompt Injection

### How It Works
1. **Command Selection**: Orchestrator selects appropriate command
2. **Template Injection**: Command template filled with context
3. **Agent Execution**: Template sent to specific agent
4. **Output Validation**: Response validated against quality gates
5. **Handoff**: Valid output passed to next agent

### Command Templates

#### Frontend Code Commands
```markdown
Command: create-react-component
Template: |
  Create a React component for {project_name} with these specifications:
  
  Component Name: {component_name}
  Props: {props}
  State: {state}
  Styling: {styling_approach}
  
  Project Context:
  - Framework: {framework} v{version}
  - State Management: {state_management}
  - Styling: {styling_framework}
  
  Requirements:
  1. Follow project coding standards from shared-context/coding-standards.md
  2. Use established patterns from project-summary.md
  3. Include proper TypeScript types if applicable
  4. Add basic error handling
  5. Include JSDoc comments
  
  Output Format:
  - Complete component code
  - Brief explanation of implementation
  - Usage examples
  - Testing recommendations
```

#### Backend API Commands
```markdown
Command: create-rest-endpoint
Template: |
  Create a REST API endpoint for {project_name} with these specifications:
  
  Endpoint: {endpoint_path}
  Method: {http_method}
  Purpose: {endpoint_purpose}
  Authentication: {auth_required}
  
  Project Context:
  - Framework: {backend_framework}
  - Database: {database_type}
  - API Style: {api_style}
  
  Requirements:
  1. Follow project architecture from project-summary.md
  2. Include proper validation
  3. Add error handling
  4. Include API documentation
  5. Consider security implications
  
  Output Format:
  - Complete endpoint implementation
  - Request/response examples
  - Error handling
  - Security considerations
```

#### Review Commands
```markdown
Command: conduct-code-review
Template: |
  Review the following code for {project_name}:
  
  Code to Review:
  {code_to_review}
  
  Review Criteria:
  1. Code quality and best practices
  2. Security vulnerabilities
  3. Performance implications
  4. Maintainability
  5. Adherence to project standards
  
  Project Context:
  - Tech Stack: {tech_stack}
  - Coding Standards: {coding_standards}
  - Architecture: {architecture}
  
  Output Format:
  - Quality assessment (1-10)
  - Specific issues found
  - Recommendations for improvement
  - Security concerns
  - Performance suggestions
```

### Execution Flow
```
1. User Request → Orchestrator
2. Orchestrator → analyze-request
3. Orchestrator → select-agents
4. For each agent:
   a. Load command template
   b. Fill with project context
   c. Execute with agent
   d. Validate output
   e. Handle errors if any
5. Orchestrator → synthesize-response
6. Return final response to user
```

### Error Handling
```markdown
If agent execution fails:
1. Log error details
2. Check if retry is appropriate
3. If retry: modify approach and retry (max 2)
4. If no retry: provide alternative solution
5. Continue with next agent if possible
```

### Context Injection
```markdown
Before each command execution:
1. Load project-summary.md
2. Extract relevant context fields
3. Inject into command template
4. Validate context completeness
5. Proceed with execution
```
