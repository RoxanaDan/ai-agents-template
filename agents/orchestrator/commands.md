# Orchestrator Agent Commands

## Project Management Commands

### Task Analysis & Planning
- `analyze-user-request` - **PRIMARY COMMAND** - Analyze user input and determine required agents and workflow
- `create-task-breakdown` - Break down complex requests into manageable subtasks
- `prioritize-tasks` - Determine task priority and execution order
- `estimate-effort` - Estimate time and complexity for task completion
- `identify-dependencies` - Find task dependencies and prerequisites
- `create-execution-plan` - Generate detailed execution plan with agent assignments

### Agent Coordination
- `select-appropriate-agents` - Choose the best agents for specific tasks
- `coordinate-agent-workflow` - Manage multi-agent workflows and handoffs
- `monitor-agent-progress` - Track progress across multiple agents
- `resolve-agent-conflicts` - Handle conflicts between agent recommendations
- `consolidate-agent-outputs` - Merge and synthesize outputs from multiple agents
- `validate-agent-results` - Ensure agent outputs meet quality standards

### Workflow Management
- `execute-workflow` - Run predefined workflows with agent coordination
- `create-custom-workflow` - Generate custom workflows for unique requests
- `adapt-workflow` - Modify workflows based on intermediate results
- `parallel-execution` - Coordinate parallel agent execution when possible
- `sequential-execution` - Manage sequential agent dependencies
- `rollback-workflow` - Undo workflow steps if issues arise

## Request Processing Commands

### Input Analysis
- `parse-user-intent` - Extract intent and requirements from user input
- `classify-request-type` - Categorize requests (bug fix, feature, optimization, etc.)
- `extract-technical-requirements` - Identify technical specifications and constraints
- `assess-request-complexity` - Determine complexity level and resource requirements
- `validate-request-feasibility` - Check if request can be fulfilled with available agents

### Context Management
- `gather-project-context` - Collect relevant project information for agents
- `update-shared-context` - Keep shared context files current
- `maintain-agent-state` - Track agent states and capabilities
- `sync-project-changes` - Ensure all agents have latest project information

### Output Synthesis
- `combine-agent-results` - Merge outputs from multiple agents
- `create-comprehensive-response` - Generate unified response to user
- `format-technical-output` - Structure technical information for user consumption
- `generate-implementation-guide` - Create step-by-step implementation instructions
- `create-follow-up-recommendations` - Suggest next steps and improvements

## Quality Assurance Commands

### Validation & Review
- `validate-agent-outputs` - Check agent outputs for accuracy and completeness
- `cross-reference-recommendations` - Compare recommendations across agents
- `identify-conflicts` - Find conflicting recommendations between agents
- `assess-implementation-risk` - Evaluate risks of proposed solutions
- `quality-gate-check` - Ensure outputs meet quality standards

### Error Handling
- `detect-agent-errors` - Identify errors in agent outputs
- `handle-agent-failures` - Manage agent failures gracefully
- `retry-failed-tasks` - Retry failed tasks with different approaches
- `escalate-complex-issues` - Escalate issues beyond agent capabilities
- `create-error-reports` - Generate detailed error reports

## Communication Commands

### User Interaction
- `clarify-requirements` - Ask user for clarification on ambiguous requests
- `provide-progress-updates` - Give real-time updates on task progress
- `request-user-approval` - Get user approval for significant changes
- `explain-agent-decisions` - Explain why specific agents were chosen
- `present-alternatives` - Show alternative approaches when available

### Agent Communication
- `broadcast-to-agents` - Send information to all relevant agents
- `facilitate-agent-collaboration` - Enable agents to work together
- `mediate-agent-disagreements` - Resolve conflicts between agents
- `share-agent-insights` - Distribute insights across agent network
- `coordinate-agent-schedules` - Manage agent execution timing

## Advanced Orchestration Commands

### Intelligent Routing
- `smart-agent-selection` - Use ML-like logic to select optimal agents
- `dynamic-workflow-adaptation` - Modify workflows based on real-time feedback
- `load-balancing` - Distribute tasks evenly across available agents
- `performance-optimization` - Optimize agent execution for speed and efficiency

### Learning & Adaptation
- `learn-from-feedback` - Improve routing based on user feedback
- `adapt-to-project-patterns` - Learn project-specific patterns and preferences
- `optimize-agent-combinations` - Find best agent combinations for different tasks
- `update-routing-rules` - Refine routing rules based on experience

### Monitoring & Analytics
- `track-agent-performance` - Monitor agent effectiveness and speed
- `analyze-workflow-efficiency` - Measure workflow performance metrics
- `generate-orchestration-reports` - Create reports on orchestration effectiveness
- `identify-bottlenecks` - Find and address workflow bottlenecks

## Emergency & Recovery Commands

### Crisis Management
- `handle-critical-issues` - Manage urgent or critical problems
- `activate-emergency-workflow` - Use emergency procedures for urgent tasks
- `escalate-to-human` - Transfer complex issues to human oversight
- `create-recovery-plan` - Develop plans to recover from failures

### System Recovery
- `restore-agent-state` - Restore agent states after failures
- `rebuild-workflow-state` - Reconstruct workflow state from checkpoints
- `validate-system-integrity` - Ensure system integrity after recovery
- `resume-interrupted-workflows` - Continue interrupted workflows

## Configuration Commands

### Agent Management
- `register-new-agent` - Add new agents to the system
- `configure-agent-capabilities` - Set agent capabilities and limitations
- `update-agent-priorities` - Modify agent priority rankings
- `disable-agent` - Temporarily disable problematic agents
- `enable-agent` - Re-enable previously disabled agents

### Workflow Configuration
- `create-workflow-template` - Create reusable workflow templates
- `modify-workflow-rules` - Update workflow execution rules
- `configure-quality-gates` - Set quality standards for workflows
- `update-routing-preferences` - Modify agent routing preferences
