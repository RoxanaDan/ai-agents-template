# Orchestrator Workflow Examples

## Example 1: Simple Feature Request

### User Request
```
"Add a dark mode toggle to the header component"
```

### Orchestrator Analysis
```markdown
**Request Type**: Frontend UI Enhancement
**Complexity**: Low
**Required Agents**: frontend:code, frontend:styling
**Estimated Time**: 30-45 minutes
**Dependencies**: None
```

### Execution Plan
```markdown
1. **frontend:code** - Add dark mode state management
2. **frontend:styling** - Implement dark mode styles
3. **cross:review** - Review implementation
```

### Agent Coordination
```markdown
**Step 1**: frontend:code
- Command: `add-component-state`
- Task: Add dark mode state to header component
- Output: Updated component with state management

**Step 2**: frontend:styling  
- Command: `implement-dark-mode`
- Task: Create dark mode styles and theme switching
- Output: CSS variables and theme implementation

**Step 3**: cross:review
- Command: `conduct-code-review`
- Task: Review dark mode implementation
- Output: Code review with recommendations
```

### Synthesized Response
```markdown
## Dark Mode Implementation

### Implementation Steps
1. **State Management**: Added dark mode state to header component
2. **Styling**: Implemented CSS variables for theme switching
3. **Toggle Functionality**: Created toggle button with proper accessibility

### Code Changes
- Updated Header component with dark mode state
- Added CSS variables for light/dark themes
- Implemented toggle functionality with localStorage persistence

### Next Steps
1. Test dark mode across all components
2. Add dark mode to other page components
3. Consider system preference detection
```

## Example 2: Complex Feature Request

### User Request
```
"Implement user profile management with avatar upload, profile editing, and order history"
```

### Orchestrator Analysis
```markdown
**Request Type**: Full-stack Feature Development
**Complexity**: High
**Required Agents**: project-resume:analysis, backend:api, backend:auth-security, frontend:code, frontend:styling, cross:review
**Estimated Time**: 4-6 hours
**Dependencies**: Authentication system, file upload infrastructure
```

### Execution Plan
```markdown
1. **project-resume:analysis** - Analyze current user system
2. **backend:api** - Create profile management endpoints
3. **backend:auth-security** - Implement file upload security
4. **frontend:code** - Create profile management components
5. **frontend:styling** - Design profile UI/UX
6. **cross:review** - Review full implementation
```

### Agent Coordination
```markdown
**Phase 1: Analysis & Planning**
- project-resume:analysis → Current user system analysis
- Identify existing patterns and constraints

**Phase 2: Backend Development**
- backend:api → Profile CRUD endpoints
- backend:auth-security → File upload security
- Parallel execution with coordination

**Phase 3: Frontend Development**
- frontend:code → Profile management components
- frontend:styling → UI design and responsive layout
- Parallel execution with shared state

**Phase 4: Integration & Review**
- cross:review → Full system review
- Integration testing and validation
```

### Synthesized Response
```markdown
## User Profile Management Implementation

### Backend Implementation
1. **API Endpoints**:
   - `GET /api/profile` - Get user profile
   - `PUT /api/profile` - Update profile
   - `POST /api/profile/avatar` - Upload avatar
   - `GET /api/profile/orders` - Get order history

2. **Security Measures**:
   - File upload validation
   - Image processing and resizing
   - Secure file storage

### Frontend Implementation
1. **Components**:
   - ProfileForm component for editing
   - AvatarUpload component with preview
   - OrderHistory component with pagination
   - ProfileLayout with responsive design

2. **State Management**:
   - Profile state in Redux
   - Form validation with error handling
   - Loading states and optimistic updates

### Implementation Timeline
- **Phase 1** (1 hour): Backend API development
- **Phase 2** (2 hours): Frontend component development
- **Phase 3** (1 hour): Integration and testing
- **Phase 4** (1 hour): Review and optimization

### Next Steps
1. Implement file upload infrastructure
2. Add form validation and error handling
3. Create responsive design for mobile
4. Add unit tests for components
5. Implement caching for order history
```

## Example 3: Bug Fix Request

### User Request
```
"The cart total is not updating correctly when items are removed"
```

### Orchestrator Analysis
```markdown
**Request Type**: Bug Fix
**Complexity**: Medium
**Required Agents**: project-resume:analysis, cross:review, frontend:code
**Estimated Time**: 1-2 hours
**Dependencies**: Cart state management analysis
```

### Execution Plan
```markdown
1. **project-resume:analysis** - Analyze cart implementation
2. **cross:review** - Review cart logic for bugs
3. **frontend:code** - Fix cart calculation logic
4. **cross:review** - Validate fix
```

### Agent Coordination
```markdown
**Step 1**: project-resume:analysis
- Command: `analyze-cart-implementation`
- Task: Review cart reducer and actions
- Output: Cart system analysis report

**Step 2**: cross:review
- Command: `review-cart-logic`
- Task: Identify calculation bugs
- Output: Bug identification and root cause

**Step 3**: frontend:code
- Command: `fix-cart-calculation`
- Task: Fix cart total calculation logic
- Output: Updated cart reducer with fix

**Step 4**: cross:review
- Command: `validate-cart-fix`
- Task: Test cart calculations
- Output: Validation report with test cases
```

### Synthesized Response
```markdown
## Cart Total Calculation Bug Fix

### Root Cause Analysis
The cart total calculation was not properly handling item removal due to:
1. Incorrect state mutation in the cart reducer
2. Missing validation for negative quantities
3. Race condition in async cart updates

### Fix Implementation
1. **Updated Cart Reducer**:
   - Fixed state mutation using immutable updates
   - Added quantity validation
   - Improved error handling

2. **Enhanced Cart Actions**:
   - Added proper action types for item removal
   - Implemented optimistic updates
   - Added error recovery

### Code Changes
```javascript
// Fixed cart reducer
const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case REMOVE_ITEM:
      return state.merge({
        items: state.items.filter(item => item.id !== action.payload.id),
        total: calculateTotal(state.items.filter(item => item.id !== action.payload.id))
      });
    // ... other cases
  }
};
```

### Testing
- Added unit tests for cart calculations
- Tested edge cases (empty cart, negative quantities)
- Verified state immutability

### Next Steps
1. Deploy fix to staging environment
2. Monitor cart functionality in production
3. Add integration tests for cart workflows
4. Consider implementing cart persistence
```

## Example 4: Performance Optimization Request

### User Request
```
"The homepage is loading slowly, especially on mobile devices"
```

### Orchestrator Analysis
```markdown
**Request Type**: Performance Optimization
**Complexity**: High
**Required Agents**: cross:performance, frontend:code, cross:devops
**Estimated Time**: 3-4 hours
**Dependencies**: Performance analysis, bundle optimization
```

### Execution Plan
```markdown
1. **cross:performance** - Analyze performance bottlenecks
2. **frontend:code** - Optimize frontend code and components
3. **cross:devops** - Implement infrastructure optimizations
4. **cross:performance** - Validate improvements
```

### Agent Coordination
```markdown
**Phase 1: Performance Analysis**
- cross:performance → Lighthouse audit and bundle analysis
- Identify specific bottlenecks and optimization opportunities

**Phase 2: Frontend Optimization**
- frontend:code → Code splitting and lazy loading
- frontend:styling → Image optimization and CSS improvements
- Parallel execution with shared optimization goals

**Phase 3: Infrastructure Optimization**
- cross:devops → CDN setup and caching strategies
- cross:performance → Monitoring and validation
- Sequential execution with performance validation
```

### Synthesized Response
```markdown
## Homepage Performance Optimization

### Performance Analysis Results
- **Current Load Time**: 4.2s (mobile), 2.8s (desktop)
- **Bundle Size**: 1.8MB (too large)
- **Lighthouse Score**: 45/100
- **Main Issues**: Large bundle, unoptimized images, no caching

### Optimization Implementation

#### Frontend Optimizations
1. **Code Splitting**:
   - Implemented route-based code splitting
   - Lazy loaded non-critical components
   - Reduced initial bundle size by 40%

2. **Image Optimization**:
   - Converted images to WebP format
   - Implemented responsive image loading
   - Added lazy loading for below-fold images

3. **CSS Optimization**:
   - Removed unused CSS
   - Implemented critical CSS inlining
   - Optimized font loading

#### Infrastructure Optimizations
1. **CDN Implementation**:
   - Set up CloudFront CDN
   - Configured caching headers
   - Implemented Gzip compression

2. **Caching Strategy**:
   - Added Redis caching for API responses
   - Implemented browser caching
   - Set up service worker for offline support

### Performance Results
- **New Load Time**: 1.8s (mobile), 1.2s (desktop)
- **Bundle Size**: 1.1MB (38% reduction)
- **Lighthouse Score**: 85/100
- **Core Web Vitals**: All metrics in green

### Implementation Timeline
- **Phase 1** (1 hour): Performance analysis and planning
- **Phase 2** (2 hours): Frontend optimizations
- **Phase 3** (1 hour): Infrastructure setup
- **Phase 4** (1 hour): Testing and validation

### Next Steps
1. Monitor performance in production
2. Set up performance alerts
3. Implement progressive loading
4. Consider server-side rendering for critical pages
```

## Example 5: Security Hardening Request

### User Request
```
"Implement comprehensive security measures for user data protection"
```

### Orchestrator Analysis
```markdown
**Request Type**: Security Hardening
**Complexity**: High
**Required Agents**: backend:auth-security, cross:review, cross:devops
**Estimated Time**: 4-6 hours
**Dependencies**: Security audit, compliance requirements
```

### Execution Plan
```markdown
1. **project-resume:analysis** - Current security assessment
2. **backend:auth-security** - Implement security measures
3. **cross:devops** - Infrastructure security
4. **cross:review** - Security validation
```

### Agent Coordination
```markdown
**Phase 1: Security Assessment**
- project-resume:analysis → Current security posture analysis
- Identify vulnerabilities and compliance gaps

**Phase 2: Backend Security**
- backend:auth-security → JWT implementation, input validation
- backend:api → API security, rate limiting
- Parallel execution with security focus

**Phase 3: Infrastructure Security**
- cross:devops → HTTPS, security headers, monitoring
- cross:review → Security testing and validation
- Sequential execution with security validation
```

### Synthesized Response
```markdown
## Comprehensive Security Implementation

### Security Assessment Results
- **Current Vulnerabilities**: 12 medium, 3 high
- **Compliance Status**: Partial GDPR compliance
- **Authentication**: Basic session-based (needs upgrade)
- **Data Protection**: Limited encryption

### Security Implementation

#### Authentication & Authorization
1. **JWT Implementation**:
   - Secure token-based authentication
   - Refresh token mechanism
   - Token expiration and rotation

2. **Multi-Factor Authentication**:
   - TOTP implementation
   - SMS backup option
   - Recovery codes

#### Data Protection
1. **Encryption**:
   - AES-256 encryption for sensitive data
   - TLS 1.3 for data in transit
   - Encrypted database connections

2. **Input Validation**:
   - Server-side validation for all inputs
   - SQL injection prevention
   - XSS protection

#### Infrastructure Security
1. **HTTPS Enforcement**:
   - SSL/TLS configuration
   - HSTS headers
   - Certificate management

2. **Security Headers**:
   - Content Security Policy
   - X-Frame-Options
   - X-Content-Type-Options

### Compliance Implementation
- **GDPR Compliance**: Data processing consent, right to deletion
- **SOC 2**: Security controls and monitoring
- **OWASP Top 10**: All vulnerabilities addressed

### Security Monitoring
- Real-time threat detection
- Security event logging
- Automated vulnerability scanning
- Incident response procedures

### Implementation Timeline
- **Phase 1** (2 hours): Authentication and authorization
- **Phase 2** (2 hours): Data protection and encryption
- **Phase 3** (1 hour): Infrastructure security
- **Phase 4** (1 hour): Monitoring and validation

### Next Steps
1. Conduct security penetration testing
2. Implement security training for team
3. Set up security monitoring dashboard
4. Create incident response procedures
5. Schedule regular security audits
```

## Orchestrator Best Practices

### 1. Request Analysis
- Always start with comprehensive request analysis
- Identify all required agents and dependencies
- Assess complexity and resource requirements
- Consider project context and constraints

### 2. Agent Coordination
- Use parallel execution when possible
- Manage dependencies carefully
- Provide clear handoff instructions
- Monitor progress and quality

### 3. Quality Assurance
- Validate all agent outputs
- Cross-reference recommendations
- Ensure consistency across agents
- Implement quality gates

### 4. Communication
- Provide clear progress updates
- Explain agent selections and reasoning
- Synthesize outputs effectively
- Ask for clarification when needed

### 5. Error Handling
- Detect and handle errors gracefully
- Retry failed tasks with different approaches
- Escalate complex issues appropriately
- Provide clear error reports
