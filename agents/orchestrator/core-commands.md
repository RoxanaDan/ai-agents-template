# Orchestrator Core Commands

## Essential Commands (8 Total)

### 1. `analyze-request`
**Purpose**: Understand user intent and determine approach
**Input**: User request string
**Output**: Request type, complexity, required agents, execution plan
**Template**: 
```
Analyze this request: "{user_request}"

Based on project context from shared-context/project-summary.md:
1. Classify request type (ui_task, api_task, bug_fix, performance, analysis)
2. Assess complexity (low, medium, high)
3. Select required agents
4. Create execution plan

Respond in JSON format:
{
  "type": "request_type",
  "complexity": "low|medium|high", 
  "agents": ["agent1", "agent2"],
  "plan": ["step1", "step2", "step3"]
}
```

### 2. `select-agents`
**Purpose**: Choose appropriate agents for the task
**Input**: Request analysis results
**Output**: Agent assignments with specific commands
**Template**:
```
For {request_type} with complexity {complexity}:

Select agents from available:
- frontend:code (React components, state management)
- frontend:styling (CSS, responsive design)
- backend:api (REST/GraphQL APIs)
- backend:auth-security (Authentication, security)
- cross:review (Code review, quality)
- cross:performance (Performance optimization)
- project-resume:analysis (Project analysis)

Assign specific commands to each agent.
```

### 3. `execute-workflow`
**Purpose**: Run the selected agents in sequence
**Input**: Agent assignments and commands
**Output**: Agent execution results
**Template**:
```
Execute workflow for {request_type}:

Step 1: {agent1} - {command1}
Step 2: {agent2} - {command2}
Step 3: {agent3} - {command3}

For each step, provide:
- Agent execution
- Output validation
- Handoff to next agent
```

### 4. `validate-output`
**Purpose**: Check agent outputs for quality and consistency
**Input**: Agent execution results
**Output**: Validation results and corrections
**Template**:
```
Validate outputs from agents:

1. Syntax validation (code, JSON, markdown)
2. Consistency check (aligns with project context)
3. Completeness check (all requirements met)
4. Quality check (follows project standards)

Report any issues and required corrections.
```

### 5. `synthesize-response`
**Purpose**: Combine agent outputs into final response
**Input**: Validated agent outputs
**Output**: Comprehensive user response
**Template**:
```
Synthesize final response:

1. Executive summary of solution
2. Implementation steps with code examples
3. Testing recommendations
4. Next steps and follow-up actions
5. Any warnings or considerations

Format for user consumption with clear, actionable guidance.
```

### 6. `handle-error`
**Purpose**: Manage failures and retry logic
**Input**: Error details and context
**Output**: Error handling and retry plan
**Template**:
```
Handle error: {error_message}

1. Identify error type (syntax, logic, context, system)
2. Determine if retry is appropriate
3. If retry: modify approach and retry (max 2 attempts)
4. If no retry: provide alternative solution
5. Log error for future improvement

Max retry attempts: 2
```

### 7. `update-context`
**Purpose**: Update project context after changes
**Input**: Changes made by agents
**Output**: Updated project-summary.md
**Template**:
```
Update project context based on changes:

1. Review changes made by agents
2. Update relevant sections in project-summary.md
3. Ensure context remains current and accurate
4. Validate context consistency

Focus on: dependencies, architecture, tech stack, configuration
```

### 8. `retry-task`
**Purpose**: Retry failed tasks with modified approach
**Input**: Failed task details and error context
**Output**: Retry execution with improvements
**Template**:
```
Retry failed task: {task_description}

Modifications for retry:
1. Simplify approach if too complex
2. Add more context if insufficient
3. Use different agent if appropriate
4. Break into smaller steps if needed

Execute retry with improved approach.
Max retries: 2
```
