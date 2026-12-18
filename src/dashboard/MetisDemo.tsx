import { useState, useRef, useEffect } from 'react'
import { Send, Mic, Paperclip, Smile, MoreVertical, Copy, Check, AlertTriangle, Cpu, Search, FileText, Shield, Zap, Users, Settings, ChevronLeft, ChevronRight, Minus, Plus, Filter, Download, Upload, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'

// Mock conversation data - using template literals to avoid TypeScript parsing issues
const welcomeMessage = `Welcome to METIS! I'm your AI security assistant. I can help you with:

\u2022 **Threat modeling** \u2014 Analyze your application architecture and identify attack paths
\u2022 **Finding triage** \u2014 Prioritize vulnerabilities based on exploitability and business impact  
\u2022 **Remediation guidance** \u2014 Get specific, actionable fix recommendations
\u2022 **Compliance mapping** \u2014 Map findings to SOC 2, ISO 27001, PCI DSS, GDPR
\u2022 **Report generation** \u2014 Create executive and technical reports

What would you like to work on today?`

const threatModelResponse = `I'll help you threat model a payment API with microservices. Let me ask a few clarifying questions to build an accurate model:

**Architecture Details:**
1. **Service Boundaries** \u2014 How many microservices? What are their responsibilities (e.g., payment processing, fraud detection, ledger, notifications)?
2. **Communication** \u2014 REST, gRPC, message queues? Sync vs async?
3. **Data Flow** \u2014 Where does sensitive data (PAN, PII) flow? Encryption at rest/in transit?
4. **Trust Boundaries** \u2014 Network zones, API gateways, service mesh?
5. **Authentication** \u2014 mTLS, JWT, OAuth2? Token propagation between services?

**Deployment:**
6. **Infrastructure** \u2014 Kubernetes, serverless, VMs? Cloud provider?
7. **External Integrations** \u2014 Payment processors (Stripe, Adyen), banks, 3DS providers?

**Compliance:**
8. **Requirements** \u2014 PCI DSS, SOX, GDPR, local regulations?

Once you provide these details, I'll generate:
- **Asset Inventory** with trust boundaries
- **Attack Surface Map** with entry points
- **Attack Paths** ranked by likelihood \u00d7 impact
- **Mitigation Recommendations** per path
- **PCI DSS Control Mapping** (if applicable)

Feel free to paste architecture diagrams, OpenAPI specs, or describe in text.`

const threatModelResult = `Excellent context. Let me generate a threat model for your payment API architecture.

---

## METIS Threat Model: Payment API (PCI DSS Level 1)

### Asset Inventory & Trust Boundaries

| Service | Trust Zone | Data Classification | External Facing |
|---------|------------|---------------------|-----------------|
| API Gateway | DMZ / Public | None (routing only) | Yes |
| Auth Service | Internal | Credentials, Tokens | No |
| Payment Processor | **CDE** (Cardholder Data Env) | **PAN, CVV, Expiry** | No |
| Fraud Engine | Internal | Transaction metadata, PII | No |
| Ledger | **CDE** | Transaction records, PAN tokens | No |
| Notification | Internal | PII (email, phone) | No |

### Attack Surface Map

**Entry Points:**
1. **API Gateway** \u2192 Public HTTPS (TLS 1.3)
   - Rate limiting: 1000 req/min per IP
   - WAF: OWASP CRS 3.3 + custom rules
   - Auth: JWT validation + mTLS to upstream

2. **Internal gRPC (mTLS)** \u2014 Service-to-service
   - Istio mutual TLS enforced
   - Authorization policies per service

3. **Kafka Topics** \u2014 Async event streams
   - SASL/SCRAM authentication
   - Topic-level ACLs

### Top Attack Paths (Ranked by Risk)

| # | Attack Path | Likelihood | Impact | Risk Score | PCI DSS Refs |
|---|-------------|------------|--------|------------|--------------|
| 1 | **API Gateway \u2192 Payment Processor**: JWT algorithm confusion (HS256\u2192RS256) allowing token forgery \u2192 unauthorized payment initiation | Medium | **Critical** | **9.2** | 6.5.6, 8.3.1 |
| 2 | **Fraud Engine \u2192 Payment Processor**: Message queue injection via Kafka \u2192 manipulated fraud scores \u2192 bypass controls | Low | **Critical** | **8.7** | 6.5.8, 10.2.1 |
| 3 | **Auth Service Compromise**: Credential stuffing \u2192 token theft \u2192 lateral movement to CDE services | Medium | High | **7.8** | 8.2.3, 8.3.1 |
| 4 | **Istio Config Drift**: Misconfigured AuthorizationPolicy \u2192 service-to-service bypass \u2192 CDE access | Low | High | **7.1** | 6.4.2, 7.1 |
| 5 | **Notification Service SSRF**: User-controlled webhook URLs \u2192 internal metadata access \u2192 cloud credential theft | Medium | Medium | **6.5** | 6.5.6, 12.10 |

### Detailed Analysis: Attack Path #1 (Highest Risk)

**Scenario:** Attacker exploits JWT algorithm confusion at API Gateway
1. Gateway accepts \`alg: "HS256"\` in JWT header
2. Attacker signs token with public key (treated as HS256 secret)
3. Forged token with \`role: "payment_admin"\` accepted
4. Gateway forwards to Payment Processor with elevated privileges
5. **Impact:** Unauthorized payment initiation, refund fraud, ledger manipulation

**Evidence Required for Validation:**
- [ ] Test JWT \`alg\` parameter handling at Gateway
- [ ] Verify Payment Processor trusts Gateway headers without re-validation
- [ ] Check if \`kid\`/\`jku\` headers are processed

**Mitigations:**
1. **Immediate:** Enforce \`alg: "RS256"\` only at Gateway; reject \`HS256\`, \`none\`
2. **Short-term:** Payment Processor validates JWT independently (defense in depth)
3. **Long-term:** Implement SPIFFE/SPIRE for service identity; remove JWT trust between services

### PCI DSS Control Mapping

| Requirement | Coverage | Gaps | METIS Recommendation |
|-------------|----------|------|---------------------|
| 6.5.6 (Injection) | WAF + input validation | gRPC/Kafka not covered | Add schema validation for protobuf/Avro |
| 8.3.1 (MFA) | mTLS for services | Human admin access? | Enforce hardware tokens for CDE access |
| 10.2.1 (Audit) | Istio access logs | Kafka audit logging? | Enable Kafka audit logs to SIEM |
| 12.10 (Incident Response) | Runbooks exist | Not tested quarterly | Schedule quarterly tabletop exercises

### Next Steps

1. **Validate Attack Path #1** \u2014 Run JWT algorithm confusion test (I can generate test cases)
2. **Review Istio AuthorizationPolicies** \u2014 Export and analyze for over-permissive rules
3. **Add Kafka Schema Registry** \u2014 Enforce Avro schemas for all topics
4. **Schedule Penetration Test** \u2014 Focus on CDE service boundaries

Would you like me to:
- Generate JWT test payloads for Path #1?
- Analyze your Istio policies (paste YAML)?
- Create a PCI DSS evidence package for QSA review?
- Model a specific threat scenario (e.g., refund fraud, account takeover)?`

const jwtTestResponse = `Here are JWT algorithm confusion test payloads for your API Gateway:

\`\`\`json
// Test 1: HS256 with public key as secret
{
  "alg": "HS256",
  "typ": "JWT"
}
{
  "sub": "attacker",
  "role": "payment_admin",
  "iat": 1700000000,
  "exp": 1700086400
}
// Sign with: openssl pkeyutl -sign -inkey public.pem -pkeyopt digest:sha256

// Test 2: "none" algorithm
{
  "alg": "none",
  "typ": "JWT"
}
{
  "sub": "attacker",
  "role": "payment_admin"
}
// No signature required

// Test 3: JWK injection (if jku supported)
{
  "alg": "RS256",
  "jku": "https://attacker.com/jwks.json",
  "typ": "JWT"
}
\`\`\`

**Validation Steps:**
1. Send each token to \`POST /api/v1/payments\` via Gateway
2. Check if Payment Processor receives forged claims
3. Verify audit logs show authentication bypass
4. Test with valid RS256 token as control

**Expected Result:** Gateway should reject HS256/none tokens with 401. If any pass, Path #1 is confirmed.`

const istioResponse = `Please paste your Istio AuthorizationPolicy YAML and I'll analyze for:

1. **Over-permissive rules** \u2014 \`principal: "*"\` or missing \`source\`
2. **Missing CDE isolation** \u2014 Payment Processor/Ledger accessible from non-CDE namespaces
3. **Ingress gaps** \u2014 External access to internal services
4. **mTLS enforcement** \u2014 \`PERMISSIVE\` mode instead of \`STRICT\`

**Example problematic pattern:**
\`\`\`yaml
apiVersion: security.istio.io/v1beta1
kind: AuthorizationPolicy
metadata:
  name: payment-processor-authz
spec:
  selector:
    matchLabels:
      app: payment-processor
  rules:
  - from:
    - source:
        principals: ["*"]  # \u274c ALLOWS ALL SERVICES
\`\`\`

**Secure pattern:**
\`\`\`yaml
rules:
- from:
  - source:
      principals: [
        "cluster.local/ns/cde/sa/api-gateway",
        "cluster.local/ns/cde/sa/fraud-engine"
      ]
  - to:
    - operation:
        methods: ["POST"]
        paths: ["/v1/payments/*"]
\`\`\`

Paste your policies and I'll provide a marked-up review.`

const pciResponse = `I'll generate a PCI DSS Evidence Package structure for your QSA:

---

## PCI DSS Evidence Package: Payment API Assessment

### 1. Scope Documentation
- [ ] CDE Diagram (network + data flow)
- [ ] System Component Inventory (all 6 services)
- [ ] Third-Party Service Providers (Stripe, GCP, Istio)

### 2. Requirement Evidence Mapping

| Req | Control | Evidence Type | Status | Location |
|-----|---------|---------------|--------|----------|
| 3.4 | PAN rendering | Tokenization config | \u2705 | Ledger service |
| 6.5.6 | Injection prevention | WAF rules + gRPC validation | \u26a0\ufe0f Partial | Gateway + TODO: gRPC |
| 8.2.3 | MFA for CDE | mTLS + hardware tokens | \u26a0\ufe0f Partial | Istio mTLS \u2705, Admin MFA \u274c |
| 10.2.1 | Audit trails | Istio + Kafka + App logs | \u26a0\ufe0f Partial | Missing Kafka audit |
| 12.10 | IR plan | Runbooks + tabletop | \u26a0\ufe0f Partial | Annual only |

### 3. Threat Model Artifacts
- [x] Asset Inventory (this conversation)
- [x] Attack Surface Map
- [x] Attack Paths (5 identified)
- [x] Risk Rankings
- [x] Mitigation Tracking

### 4. Penetration Test Evidence (when completed)
- [ ] Scope & Rules of Engagement
- [ ] Findings with Evidence
- [ ] Retest Verification
- [ ] Attestation of Compliance (AoC)

### 5. Continuous Monitoring
- [ ] Monthly automated scans
- [ ] Quarterly manual review
- [ ] Change detection alerts

**Next Action:** Run JWT algorithm confusion test (Attack Path #1) \u2014 this is a Requirement 6.5.6 validation.`

const initialMessages = [
  {
    id: '1',
    role: 'assistant' as const,
    content: welcomeMessage,
    timestamp: new Date(Date.now() - 300000),
    type: 'welcome'
  },
  {
    id: '2',
    role: 'user' as const,
    content: 'I need help threat modeling a payment API with microservices architecture.',
    timestamp: new Date(Date.now() - 240000),
    type: 'user'
  },
  {
    id: '3',
    role: 'assistant' as const,
    content: threatModelResponse,
    timestamp: new Date(Date.now() - 180000),
    type: 'threat_model'
  },
  {
    id: '4',
    role: 'user' as const,
    content: 'We have 6 services: API Gateway, Auth, Payment Processor, Fraud Engine, Ledger, Notification. They communicate via gRPC with mTLS. Kafka for async events. PCI DSS Level 1 required. Deployed on GKE with Istio service mesh.',
    timestamp: new Date(Date.now() - 120000),
    type: 'user'
  },
  {
    id: '5',
    role: 'assistant' as const,
    content: threatModelResult,
    timestamp: new Date(Date.now() - 60000),
    type: 'threat_model_result'
  }
]

const suggestedPrompts = [
  'Generate JWT test cases for algorithm confusion',
  'Analyze Istio AuthorizationPolicy YAML',
  'Create PCI DSS evidence package',
  'Model refund fraud attack scenario',
  'Map findings to ISO 27001 controls',
  'Generate executive summary report'
]

const projects = [
  { id: '1', name: 'Acme Web App', type: 'Web Application', findings: 12, lastActivity: '2 hours ago' },
  { id: '2', name: 'Partner Portal', type: 'Web Application', findings: 5, lastActivity: '1 day ago' },
  { id: '3', name: 'Payment API', type: 'API / Microservices', findings: 3, lastActivity: '3 days ago' },
  { id: '4', name: 'Mobile API v2', type: 'API / Mobile', findings: 1, lastActivity: '1 week ago' },
]

export default function MetisDemo() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState<'chat' | 'projects' | 'findings' | 'reports'>('chat')
  const [selectedProject, setSelectedProject] = useState(projects[0])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isTyping) return

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input,
      timestamp: new Date(),
      type: 'user'
    }

    setMessages(prev => [...prev, userMessage])
    const userInput = input
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = `Thanks for your message. I'm the METIS AI assistant (demo mode). I can help you with:

\u2022 **Threat modeling** \u2014 Analyze architectures, identify attack paths
\u2022 **Finding triage** \u2014 Prioritize vulnerabilities with context
\u2022 **Remediation guidance** \u2014 Specific, actionable fix recommendations
\u2022 **Compliance mapping** \u2014 SOC 2, ISO 27001, PCI DSS, GDPR
\u2022 **Report generation** \u2014 Executive and technical reports

For the demo, I have detailed responses for:
- JWT algorithm confusion testing
- Istio AuthorizationPolicy analysis
- PCI DSS evidence packages

Try asking about one of these topics, or describe your security scenario and I'll provide a structured analysis.`

      const lowerInput = userInput.toLowerCase()
      if (lowerInput.includes('jwt') || lowerInput.includes('algorithm')) aiResponse = jwtTestResponse
      else if (lowerInput.includes('istio') || lowerInput.includes('authorization') || lowerInput.includes('policy')) aiResponse = istioResponse
      else if (lowerInput.includes('pci') || lowerInput.includes('evidence') || lowerInput.includes('compliance') || lowerInput.includes('qsa')) aiResponse = pciResponse

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: aiResponse,
        timestamp: new Date(),
        type: 'assistant'
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500 + Math.random() * 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="h-full flex flex-col">
      {/* METIS Header */}
      <div className="flex items-center justify-between p-4 border-b border-sentriora-border bg-sentriora-surface/50">
        <div className="flex items-center gap-3">
          <Cpu className="w-8 h-8 text-sentriora-primary" />
          <div>
            <h1 className="text-xl font-bold text-sentriora-text">METIS Workspace</h1>
            <p className="body-sm text-sentriora-muted">AI-Assisted Security Workspace \u2014 Demo Mode</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 text-xs font-medium bg-sentriora-primary/10 text-sentriora-primary rounded-full">Private Beta</span>
          <button className="btn-ghost p-2" aria-label="Settings"><Settings className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Projects */}
        <aside className={`w-72 lg:w-80 flex-shrink-0 border-r border-sentriora-border bg-sentriora-surface transition-all duration-300 flex flex-col ${sidebarOpen ? '' : 'w-0 overflow-hidden'}`}>
          <div className="p-4 border-b border-sentriora-border flex items-center justify-between">
            <h2 className="font-semibold text-sentriora-text">Projects</h2>
            <button className="btn-ghost p-1.5" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label={sidebarOpen ? 'Collapse' : 'Expand'}>
              {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  selectedProject.id === project.id
                    ? 'bg-sentriora-primary/10 border border-sentriora-primary/30 text-sentriora-text'
                    : 'text-sentriora-muted hover:text-sentriora-text hover:bg-sentriora-bg'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">{project.name}</span>
                  <span className="px-1.5 py-0.5 text-xs bg-sentriora-primary/10 text-sentriora-primary rounded">{project.findings}</span>
                </div>
                <p className="body-sm text-sentriora-muted">{project.type}</p>
                <p className="body-sm text-sentriora-muted mt-1">{project.lastActivity}</p>
              </button>
            ))}
            <button className="btn-secondary w-full mt-2 justify-center">
              <Plus className="w-4 h-4" />
              New Project
            </button>
          </div>
        </aside>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Tab Bar */}
          <div className="border-b border-sentriora-border bg-sentriora-surface/50">
            <nav className="flex overflow-x-auto px-4" aria-label="Workspace tabs">
              {[
                { id: 'chat', label: 'AI Assistant', icon: Cpu },
                { id: 'projects', label: 'Projects', icon: FileText },
                { id: 'findings', label: 'Findings', icon: AlertTriangle },
                { id: 'reports', label: 'Reports', icon: Shield },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-sentriora-primary text-sentriora-primary'
                      : 'border-transparent text-sentriora-muted hover:text-sentriora-text'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Chat Messages */}
          {activeTab === 'chat' && (
            <div className="flex-1 overflow-y-auto p-6 space-y-6" role="log" aria-live="polite">
              {messages.map((message, i) => (
                <div
                  key={message.id}
                  className={`flex gap-4 animate-slide-up ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                  style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${message.role === 'user' ? 'bg-sentriora-primary/10 text-sentriora-primary' : 'bg-sentriora-secondary/10 text-sentriora-secondary'}`}>
                    {message.role === 'user' ? 'U' : 'M'}
                  </div>
                  <div className={`flex-1 ${message.role === 'user' ? 'text-right' : ''}`}>
                    <div className={`max-w-[85%] ${message.role === 'user' ? 'ml-auto' : 'mr-auto'}`}>
                      <div className={`bg-sentriora-bg rounded-2xl p-4 border border-sentriora-border ${message.role === 'user' ? 'rounded-tr-none' : 'rounded-tl-none'}`}>
                        <div className="prose prose-invert max-w-none text-sentriora-text whitespace-pre-wrap">
                          {message.content}
                        </div>
                        <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-sentriora-border">
                          <span className="body-sm text-sentriora-muted">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          {message.role === 'assistant' && (
                            <button
                              onClick={() => copyToClipboard(message.content)}
                              className="p-1.5 text-sentriora-muted hover:text-sentriora-primary transition-colors rounded"
                              aria-label="Copy message"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-4 animate-fade-in">
                  <div className="w-8 h-8 rounded-full bg-sentriora-secondary/10 text-sentriora-secondary flex items-center justify-center text-sm font-medium flex-shrink-0">M</div>
                  <div className="bg-sentriora-bg rounded-2xl p-4 border border-sentriora-border rounded-tl-none max-w-[85%]">
                    <div className="flex items-center gap-2 text-sentriora-muted">
                      <span className="animate-bounce">\u2022</span>
                      <span className="animate-bounce" style={{ animationDelay: '100ms' }}> \u2022</span>
                      <span className="animate-bounce" style={{ animationDelay: '200ms' }}> \u2022</span>
                      <span className="body-sm">METIS is thinking...</span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-3">Projects</h2>
                <button className="btn-primary"><Plus className="w-4 h-4" /> New Project</button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <div key={project.id} className="card p-6 hover:border-sentriora-primary/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-medium text-sentriora-text">{project.name}</h3>
                        <p className="body-sm text-sentriora-muted">{project.type}</p>
                      </div>
                      <span className="px-2 py-1 text-xs font-medium bg-sentriora-primary/10 text-sentriora-primary rounded-full">{project.findings} findings</span>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-sentriora-muted">Critical</span>
                        <span className="font-medium text-red-400">{project.id === '1' ? '2' : project.id === '2' ? '1' : '0'}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-sentriora-muted">High</span>
                        <span className="font-medium text-orange-400">{project.id === '1' ? '4' : project.id === '2' ? '2' : '1'}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-sentriora-muted">Medium</span>
                        <span className="font-medium text-yellow-400">{project.id === '1' ? '4' : '2'}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-sentriora-muted">Low</span>
                        <span className="font-medium text-sentriora-muted">{project.id === '1' ? '2' : '1'}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn-secondary flex-1 text-sm">Open</button>
                      <button className="btn-ghost text-sm"><Download className="w-4 h-4" /></button>
                    </div>
                    <p className="body-sm text-sentriora-muted mt-3">Last activity: {project.lastActivity}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Findings Tab */}
          {activeTab === 'findings' && (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-3">All Findings</h2>
                <div className="flex gap-2">
                  <button className="btn-secondary text-sm"><Filter className="w-4 h-4" /> Filters</button>
                  <button className="btn-primary text-sm"><Plus className="w-4 h-4" /> Add Finding</button>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { id: 'FND-001', title: 'SQL Injection in User Search', project: 'Acme Web App', severity: 'critical', status: 'open', cvss: 9.8, discovered: '2026-01-12' },
                  { id: 'FND-002', title: 'XSS in Comment Widget', project: 'Partner Portal', severity: 'high', status: 'in_review', cvss: 7.5, discovered: '2026-01-11' },
                  { id: 'FND-003', title: 'Auth Bypass via JWT Confusion', project: 'Payment API', severity: 'critical', status: 'open', cvss: 9.2, discovered: '2026-01-12' },
                  { id: 'FND-004', title: 'Info Disclosure in Error Handling', project: 'Mobile API v2', severity: 'medium', status: 'open', cvss: 5.3, discovered: '2026-01-10' },
                  { id: 'FND-005', title: 'Rate Limit Bypass on Login', project: 'Acme Web App', severity: 'high', status: 'verified', cvss: 7.1, discovered: '2026-01-09' },
                ].map((finding) => (
                  <div key={finding.id} className="card p-4 hover:border-sentriora-primary/30 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-medium text-sentriora-text">{finding.title}</h4>
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                            finding.severity === 'critical' ? 'bg-red-500/20 text-red-400' :
                            finding.severity === 'high' ? 'bg-orange-500/20 text-orange-400' :
                            finding.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-sentriora-border text-sentriora-muted'
                          }`}>
                            {finding.severity.toUpperCase()}
                          </span>
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                            finding.status === 'open' ? 'bg-sentriora-primary/20 text-sentriora-primary' :
                            finding.status === 'in_review' ? 'bg-sentriora-secondary/20 text-sentriora-secondary' :
                            finding.status === 'verified' ? 'bg-green-500/20 text-green-400' :
                            'bg-sentriora-border text-sentriora-muted'
                          }`}>
                            {finding.status.replace('_', ' ')}
                          </span>
                          <span className="px-2 py-0.5 text-xs font-medium bg-sentriora-border text-sentriora-muted rounded-full">CVSS {finding.cvss}</span>
                        </div>
                        <p className="body-sm text-sentriora-muted">{finding.project} \u2022 Discovered {new Date(finding.discovered).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="btn-ghost p-2"><FileText className="w-4 h-4" /></button>
                        <button className="btn-ghost p-2"><RefreshCw className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reports Tab */}
          {activeTab === 'reports' && (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-3">Reports</h2>
                <button className="btn-primary"><Plus className="w-4 h-4" /> Generate Report</button>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: 'Q4 2025 Assessment Report', project: 'Acme Web App', type: 'Executive + Technical', generated: '2026-01-10', status: 'final', pages: 47 },
                  { title: 'Payment API Threat Model', project: 'Payment API', type: 'Threat Model', generated: '2026-01-12', status: 'draft', pages: 23 },
                  { title: 'PCI DSS Evidence Package', project: 'Payment API', type: 'Compliance', generated: '2026-01-12', status: 'draft', pages: 31 },
                  { title: 'Monthly Security Posture', project: 'All Projects', type: 'Executive Summary', generated: '2026-01-01', status: 'final', pages: 12 },
                ].map((report) => (
                  <div key={report.title} className="card p-6 hover:border-sentriora-primary/30 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-medium text-sentriora-text">{report.title}</h3>
                        <p className="body-sm text-sentriora-muted">{report.project} \u2022 {report.type}</p>
                      </div>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${report.status === 'final' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {report.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-sentriora-muted mb-4">
                      <span>{report.pages} pages</span>
                      <span>Generated {new Date(report.generated).toLocaleDateString()}</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn-secondary flex-1 text-sm"><Download className="w-4 h-4 mr-1" /> Download</button>
                      <button className="btn-ghost text-sm"><FileText className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-sentriora-border bg-sentriora-surface/50 p-4">
            <div className="max-w-4xl mx-auto">
              {/* Suggested Prompts */}
              {messages.length <= 2 && (
                <div className="mb-4">
                  <p className="body-sm text-sentriora-muted mb-2">Try asking:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedPrompts.map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => { setInput(prompt); handleSend(); }}
                        className="px-3 py-1.5 text-sm text-sentriora-muted bg-sentriora-bg border border-sentriora-border rounded-full hover:border-sentriora-primary/50 hover:text-sentriora-text transition-all"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-end gap-3">
                <div className="flex-1 relative">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask METIS about threat modeling, finding triage, remediation, compliance..."
                    rows={1}
                    className="input pr-16 resize-none min-h-[48px] max-h-48"
                    style={{ height: 'auto' }}
                    disabled={isTyping}
                  />
                  <div className="absolute bottom-2 right-2 flex items-center gap-1">
                    <button className="p-2 text-sentriora-muted hover:text-sentriora-text transition-colors" aria-label="Attach file"><Paperclip className="w-4 h-4" /></button>
                    <button className="p-2 text-sentriora-muted hover:text-sentriora-text transition-colors" aria-label="Voice input"><Mic className="w-4 h-4" /></button>
                    <button className="p-2 text-sentriora-muted hover:text-sentriora-text transition-colors" aria-label="Emoji"><Smile className="w-4 h-4" /></button>
                  </div>
                </div>
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="btn-primary p-3 h-12 flex-shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="body-sm text-sentriora-muted text-center mt-2">
                Demo mode \u2014 responses are simulated. <Link to="/request-access" className="link">Request full METIS access</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
