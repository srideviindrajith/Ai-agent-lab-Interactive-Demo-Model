"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  PenTool,
  MessageSquare,
  HeadphonesIcon,
  Sparkles,
  Loader2,
  Copy,
  Check,
  ArrowRight,
  Terminal,
  Activity,
  Cpu,
  Download,
  Share2,
  Database,
  RefreshCw,
  CornerDownRight,
  Play,
} from "lucide-react";

// Types
interface DemoOutput {
  leadMagnet?: { title: string; description: string };
  funnelPlan?: { stage: string; action: string }[];
  outreachStrategy?: { channel: string; message: string }[];
  conversionPlan?: { step: string; tactic: string }[];
  content?: string;
  ctaSuggestions?: string[];
  hashtags?: string[];
  hookIdeas?: string[];
  objectionHandling?: { objection: string; response: string };
  closingScript?: string;
  urgencyStrategy?: string[];
  followUpPlan?: string[];
  replyDraft?: string;
  resolutionSteps?: string[];
  escalationPath?: string[];
  satisfactionTips?: string[];
}

interface AgentDemoProps {
  id: string;
  icon: any;
  title: string;
  description: string;
  version: string;
  inputs: { label: string; key: string; type: string; placeholder: string; options?: string[] }[];
  generateOutput: (inputs: Record<string, string>) => DemoOutput;
}

// Data generator functions (from components)
const generateLeadOutput = (inputs: Record<string, string>): DemoOutput => {
  const businessType = inputs.businessType || "business";
  const audience = inputs.targetAudience || "customers";
  const offer = inputs.offer || "products";

  return {
    leadMagnet: {
      title: `The Ultimate ${businessType.charAt(0).toUpperCase() + businessType.slice(1)} Success Guide for ${audience.charAt(0).toUpperCase() + audience.slice(1)}`,
      description: `A comprehensive free resource that addresses the top 5 pain points of ${audience}, featuring your exclusive ${offer}. Designed to capture emails and qualify leads automatically.`,
    },
    funnelPlan: [
      { stage: "Awareness", action: `Social media ads targeting ${audience} with value-first content about ${offer}` },
      { stage: "Interest", action: `Retargeting campaign driving to lead magnet landing page` },
      { stage: "Consideration", action: `Email sequence (5 days) sharing case studies and ${offer} benefits` },
      { stage: "Conversion", action: `Limited-time offer with urgency messaging and social proof` },
      { stage: "Retention", action: `Onboarding sequence and referral program launch` },
    ],
    outreachStrategy: [
      { channel: "Email", message: `Personalized outreach highlighting how your ${offer} solves specific ${audience} challenges` },
      { channel: "LinkedIn", message: `Connection requests with value-add content, followed by ${offer} introduction` },
      { channel: "Twitter/X", message: `Engagement strategy targeting ${audience} conversations with subtle ${businessType} expertise` },
    ],
    conversionPlan: [
      { step: "Week 1", tactic: `Launch lead magnet to warm audience, collect testimonials` },
      { step: "Week 2", tactic: `Scale paid ads to cold ${audience} traffic` },
      { step: "Week 3", tactic: `Webinar showcasing ${offer} with exclusive bonus` },
      { step: "Week 4", tactic: `Retarget non-converters with limited-time discount` },
    ],
  };
};

const generateContentOutput = (inputs: Record<string, string>): DemoOutput => {
  const contentType = inputs.contentType || "blog";
  const topic = inputs.topic || "your topic";
  const tone = inputs.tone || "professional";

  const contentMap: Record<string, string> = {
    blog: `# ${topic}: The Complete Guide for Success\n\nAre you struggling to master ${topic}? You're not alone. In this comprehensive guide, we'll explore everything you need to know to become an expert.\n\n## Why ${topic} Matters\n\nUnderstanding ${topic} is crucial for anyone looking to stay ahead in today's competitive landscape. The benefits are clear:\n\n- Improved efficiency and productivity\n- Better decision-making capabilities\n- Enhanced competitive advantage\n- Long-term sustainable growth\n\n## Getting Started with ${topic}\n\nThe journey to mastering ${topic} begins with a solid foundation. Here's your step-by-step approach:\n\n1. **Assess your current situation** - Understand where you stand\n2. **Set clear goals** - Define what success looks like\n3. **Create an action plan** - Break down the journey into manageable steps\n4. **Execute consistently** - Small daily actions compound over time\n\n## Key Strategies for Success\n\nSuccess in ${topic} requires a ${tone} approach that combines strategy with execution. Focus on these core principles:\n\n- Start small and scale gradually\n- Measure everything and optimize\n- Stay adaptable to change\n- Invest in continuous learning\n\n## Conclusion\n\nMastering ${topic} is within your reach. Start implementing these strategies today and watch your results transform. The key is taking action now.`,
    caption: `Ready to level up your ${topic} game? Here's what nobody tells you...\n\nAfter years of experience, I've discovered the secrets that actually move the needle.\n\nThe truth? Most people overcomplicate ${topic}. They chase trends instead of fundamentals.\n\nHere's the simple approach that works:\n\n1. Start with clarity\n2. Focus on impact\n3. Execute with consistency\n\nSave this for later and follow for more insights on ${topic}!\n\nWhat's your biggest challenge with ${topic}? Drop a comment below.`,
    adCopy: `Transform Your Life with ${topic}\n\nTired of struggling with ${topic}? Our proven system has helped thousands achieve results they never thought possible.\n\nWhat you get:\n- Step-by-step guidance\n- Expert support\n- Real results in 30 days\n\nLimited spots available. Act now!\n\n[Get Started Today ->]`,
    script: `[Opening - Hook]\n\nWhat if I told you that everything you know about ${topic} is wrong?\n\nThat's what I thought too, until I discovered this...\n\n[Body - Problem/Agitation]\n\nMost people struggle with ${topic} because they're following outdated advice. They waste time, money, and energy on strategies that simply don't work.\n\nBut here's the truth - the solution is simpler than you think.\n\n[Body - Solution]\n\nAfter working with hundreds of people on ${topic}, I've identified the exact framework that creates results. It comes down to three key principles:\n\nFirst, clarity. Know exactly what you want.\nSecond, strategy. Have a proven path forward.\nThird, consistency. Execute daily without fail.\n\n[Call to Action]\n\nIf you're ready to finally master ${topic}, click the link below. This is your moment.\n\n[End]`,
    email: `Subject: The ${topic} secret that changed everything\n\nHi [Name],\n\nI wanted to share something important with you about ${topic}.\n\nAfter years of trial and error, I finally cracked the code. And it's simpler than I ever imagined.\n\nHere's the thing: success with ${topic} isn't about working harder. It's about working smarter with the right approach.\n\nThe top performers in our space all follow the same pattern:\n\n1. They start with clear goals\n2. They follow proven systems\n3. They stay consistent even when it's hard\n\nThis ${tone} approach has helped countless people just like you achieve results they never thought possible.\n\nReady to transform your approach to ${topic}?\n\n[CTA Button]\n\nTo your success,\nThe NEXUS Team`,
  };

  return {
    content: contentMap[contentType] || contentMap.blog,
    ctaSuggestions: [
      "Start Your Journey Today - Free Consultation",
      `Get Your Free ${topic} Starter Kit`,
      "Join 10,000+ Success Stories",
      "Limited Time: 50% Off Your First Month",
    ],
    hashtags: [
      `#${topic.replace(/\s+/g, '')}`,
      "#Success",
      "#Growth",
      "#Innovation",
      "#Tips",
      "#Strategy",
      "#Transformation",
    ],
    hookIdeas: [
      `What if everything you knew about ${topic} was wrong?`,
      `After 10 years in ${topic}, here's the truth nobody shares...`,
      `The ${topic} secret that took me from zero to hero`,
      `I studied 1000 ${topic} experts. Here's what they all do differently.`,
      `Stop wasting time on ${topic} - do this instead.`,
    ],
  };
};

const generateSalesOutput = (inputs: Record<string, string>): DemoOutput => {
  const product = inputs.productName || "our solution";
  const price = inputs.price || "our competitive pricing";
  const objection = inputs.customerObjection || "price concerns";

  return {
    objectionHandling: {
      objection: objection,
      response: `I completely understand your concern about ${objection.toLowerCase()}. Many of our most successful clients felt the same way initially. Here's what they discovered: The true cost isn't the investment in ${product} - it's the cost of NOT solving this problem. When you factor in [specific ROI metric], the value becomes clear. Would it help if I shared how [similar customer type] achieved [specific result] within [timeframe]? They faced the exact same concern and now consider ${product} their best business decision this year.`,
    },
    closingScript: `Perfect, I can see you're serious about solving this.\n\nBased on everything we've discussed, ${product} is clearly the right fit for your situation. You mentioned [need 1] and [need 2] - both of which are directly addressed by [specific feature].\n\nHere's what I recommend: Let's get you started with our [plan/option]. This gives you everything you need including [benefit 1], [benefit 2], and access to [exclusive feature].\n\nI have availability this [day] or [day] to get everything set up for you. Which works better for your schedule?\n\n[Wait for response]\n\nExcellent. I'll send over the paperwork right now and you'll have access within 24 hours. Welcome aboard!`,
    urgencyStrategy: [
      "Limited availability - only 5 spots remaining at the current price",
      `Special bonus expires ${new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`,
      "Next 10 customers receive complimentary onboarding call (worth $500)",
      "Price increase coming soon - lock in current rate now",
      "Exclusive community access for early adopters only",
    ],
    followUpPlan: [
      "Day 1: Send personalized recap email with proposal attached",
      "Day 3: Share relevant case study addressing their specific concerns",
      "Day 7: Value-add touchpoint with industry insights",
      "Day 14: Check-in call - reiterate ROI and answer questions",
      "Day 21: Final outreach with limited-time incentive",
      "Day 30+: Monthly newsletter and re-engagement campaign",
    ],
  };
};

const generateSupportOutput = (inputs: Record<string, string>): DemoOutput => {
  const issue = inputs.customerIssue || "your issue";
  const product = inputs.productName || "our product";
  const priority = inputs.priorityLevel || "medium";

  const priorityResponse = {
    low: "within 24-48 hours",
    medium: "within 12 hours",
    high: "within 2 hours",
  };

  return {
    replyDraft: `Dear Valued Customer,\n\nThank you for reaching out about ${issue}. I completely understand how frustrating this must be, and I'm here to help resolve this for you right away.\n\nI've reviewed your account and identified the issue. Here's what I'm doing to fix it:\n\n[Specific resolution step 1]\n[Specific resolution step 2]\n[Specific resolution step 3]\n\nI've prioritized your case as ${priority.toUpperCase()} priority, so you can expect a complete resolution ${priorityResponse[priority as keyof typeof priorityResponse]}.\n\nAs a valued customer, I want to make this right. Here's what I'm offering:\n- [Compensation/goodwill gesture]\n- [Additional support/proactive follow-up]\n\nPlease reply if you have any questions. I'm personally monitoring your case and will ensure this is fully resolved.\n\nBest regards,\nCustomer Success Team\nNEXUS Support`,
    resolutionSteps: [
      `Acknowledge: Validate the customer's concern about ${issue} and express genuine empathy`,
      `Investigate: Review ${product} logs, account settings, and recent activity to identify root cause`,
      `Communicate: Explain findings in simple terms without technical jargon`,
      `Resolve: Implement the fix and verify it's working correctly`,
      `Confirm: Follow up to ensure the solution fully addresses their needs`,
      `Document: Log the issue and solution for future reference and prevention`,
    ],
    escalationPath: [
      "Level 1: Customer Support Agent - First response and basic troubleshooting",
      "Level 2: Senior Support Specialist - Complex issues requiring advanced knowledge",
      "Level 3: Technical Team - System-level problems and bugs",
      "Level 4: Engineering Lead - Critical escalations and product changes",
      "Executive: VP of Customer Success - Business-impacting situations",
    ],
    satisfactionTips: [
      `Personalize: Use their name and reference specific details about their ${issue}`,
      "Anticipate: Address related concerns before they ask",
      "Over-communicate: Provide status updates proactively",
      "Compensate: Offer goodwill gesture matching issue severity",
      "Follow up: Check in 48 hours after resolution",
      "Learn: Share feedback with product team to prevent recurrence",
    ],
  };
};

const agents: AgentDemoProps[] = [
  {
    id: "lead-generation",
    icon: TrendingUp,
    title: "Lead Generation Agent",
    description: "Build lead captures, marketing campaigns, and funnel maps.",
    version: "v2.1.0-online",
    inputs: [
      { label: "Business Type", key: "businessType", type: "text", placeholder: "e.g., SaaS, E-commerce, Consulting" },
      { label: "Target Audience", key: "targetAudience", type: "text", placeholder: "e.g., Small business owners, Startup founders" },
      { label: "Core Offer Value", key: "offer", type: "text", placeholder: "e.g., 14-day free trial, free assessment report" },
    ],
    generateOutput: generateLeadOutput,
  },
  {
    id: "content-generator",
    icon: PenTool,
    title: "Content Generator Agent",
    description: "Write SEO briefs, scripts, captions, and articles.",
    version: "v3.0.4-stable",
    inputs: [
      { label: "Content Format", key: "contentType", type: "select", placeholder: "Select Format", options: ["Blog", "Caption", "Ad Copy", "Script", "Email"] },
      { label: "Primary Topic Focus", key: "topic", type: "text", placeholder: "e.g., AI automation, scaling SaaS, content strategy" },
      { label: "Acoustic Tone", key: "tone", type: "select", placeholder: "Select Tone", options: ["Professional", "Casual", "Humorous", "Inspirational", "Educational"] },
    ],
    generateOutput: generateContentOutput,
  },
  {
    id: "sales-closing",
    icon: MessageSquare,
    title: "Sales Closing Agent",
    description: "Handle structural objections and compile urgency hooks.",
    version: "v1.8.9-beta",
    inputs: [
      { label: "Product Name", key: "productName", type: "text", placeholder: "e.g., Enterprise Nexus Studio" },
      { label: "Pricing Structure", key: "price", type: "text", placeholder: "e.g., $499/month, $4000 upfront" },
      { label: "Customer Objection", key: "customerObjection", type: "text", placeholder: "e.g., Cost is too high, team is too busy" },
    ],
    generateOutput: generateSalesOutput,
  },
  {
    id: "customer-support",
    icon: HeadphonesIcon,
    title: "Customer Support Agent",
    description: "Analyze system logs, draft resolutions, and compile escalation tracks.",
    version: "v2.5.0-online",
    inputs: [
      { label: "Reported Customer Issue", key: "customerIssue", type: "textarea", placeholder: "Explain the details of the customer issue..." },
      { label: "Involved Product/Service", key: "productName", type: "text", placeholder: "e.g., API Gateway, Web App" },
      { label: "System Priority", key: "priorityLevel", type: "select", placeholder: "Priority Level", options: ["Low", "Medium", "High"] },
    ],
    generateOutput: generateSupportOutput,
  },
];

// Mock historical logs to load initially
const initialHistory = [
  {
    id: "run-9842",
    agentId: "lead-generation",
    agentTitle: "Lead Generation Agent",
    timestamp: "12 mins ago",
    inputs: { businessType: "SaaS", targetAudience: "Solopreneurs", offer: "Free Audit" },
    output: generateLeadOutput({ businessType: "SaaS", targetAudience: "Solopreneurs", offer: "Free Audit" }),
  },
  {
    id: "run-9839",
    agentId: "content-generator",
    agentTitle: "Content Generator Agent",
    timestamp: "45 mins ago",
    inputs: { contentType: "email", topic: "NextJS 14 Speed", tone: "Educational" },
    output: generateContentOutput({ contentType: "email", topic: "NextJS 14 Speed", tone: "Educational" }),
  },
];

export default function HomePage() {
  const [selectedAgent, setSelectedAgent] = useState<AgentDemoProps>(agents[0]);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [output, setOutput] = useState<DemoOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"render" | "json">("render");
  
  // Interactive console states
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [history, setHistory] = useState<any[]>(initialHistory);
  
  // Analytics logs
  const [analytics, setAnalytics] = useState({
    avgLatency: 1.62,
    tokenCount: 428,
    cost: 0.00128,
    reliability: 99.4,
    callsData: [32, 45, 28, 55, 42, 60, 48],
  });

  const outputEndRef = useRef<HTMLDivElement>(null);

  // Set default values when agent changes
  useEffect(() => {
    const defaults: Record<string, string> = {};
    selectedAgent.inputs.forEach((input) => {
      if (input.type === "select" && input.options) {
        defaults[input.key] = input.options[0].toLowerCase();
      } else {
        defaults[input.key] = "";
      }
    });
    setInputs(defaults);
    setOutput(null);
    setConsoleLogs([]);
  }, [selectedAgent]);

  // Scroll terminal logs
  useEffect(() => {
    if (outputEndRef.current) {
      outputEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [consoleLogs]);

  // Mock Generation with live logging
  const handleGenerate = () => {
    setIsGenerating(true);
    setOutput(null);
    setConsoleLogs([]);

    const logSteps = [
      `[SYS] INITIALIZING ORCHESTRATOR LINK FOR THREAD ID: nxs-${Math.floor(Math.random() * 9000 + 1000)}...`,
      `[LOAD] FETCHING MODULE SCHEMA FOR ${selectedAgent.title.toUpperCase()}...`,
      `[OK] COMPILED PARAMETERS: ${JSON.stringify(inputs)}`,
      `[RUN] ATTACHING NEURAL SYNAPSE TO LOGIC CLUSTER...`,
      `[RUN] QUERYING DATA ENGINE AND VECTOR EMBEDDINGS...`,
      `[LOAD] EVALUATING CONTENT OBJECTS AND COMPLIANCE RULES...`,
      `[OK] AGENT PIPELINE GENERATED. FORMATTING BUFFER...`,
      `[SYS] PIPELINE EXECUTION SUCCESSFUL. RESOLVING PAYLOAD.`,
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logSteps.length) {
        setConsoleLogs((prev) => [...prev, logSteps[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        const result = selectedAgent.generateOutput(inputs);
        setOutput(result);
        setIsGenerating(false);

        // Add to history
        const newRun = {
          id: `run-${Math.floor(Math.random() * 9000 + 1000)}`,
          agentId: selectedAgent.id,
          agentTitle: selectedAgent.title,
          timestamp: "Just now",
          inputs: { ...inputs },
          output: result,
        };
        setHistory((prev) => [newRun, ...prev]);

        // Shift analytics mock
        setAnalytics((prev) => {
          const nextData = [...prev.callsData.slice(1), Math.floor(Math.random() * 45 + 20)];
          const newLatency = parseFloat((1.2 + Math.random() * 0.8).toFixed(2));
          const newTokens = Math.floor(350 + Math.random() * 250);
          return {
            avgLatency: newLatency,
            tokenCount: newTokens,
            cost: parseFloat((newTokens * 0.000003).toFixed(5)),
            reliability: parseFloat((99 + Math.random()).toFixed(1)),
            callsData: nextData,
          };
        });
      }
    }, 350);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(output, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadHistoryItem = (item: any) => {
    const agent = agents.find((a) => a.id === item.agentId);
    if (agent) {
      setSelectedAgent(agent);
      // Wait minor tick for effect
      setTimeout(() => {
        setInputs(item.inputs);
        setOutput(item.output);
        setConsoleLogs(["[SYS] RESTORED PREVIOUS EXECUTION STATE FROM HISTORY CACHE"]);
      }, 50);
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const downloadTextFile = () => {
    if (!output) return;
    const element = document.createElement("a");
    const file = new Blob([JSON.stringify(output, null, 2)], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${selectedAgent.id}-agent-output.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Helper renderer for structured Output Panel
  const renderConsoleOutput = (out: DemoOutput) => {
    if (selectedAgent.id === "lead-generation") {
      return (
        <div className="space-y-4 text-xs font-mono">
          <div className="border border-cyber-cyan/20 bg-cyber-black/40 p-4 rounded">
            <p className="text-cyber-cyan font-bold mb-1">&gt; LEAD MAGNET DETAILS</p>
            <p className="text-white font-semibold mb-2">{out.leadMagnet?.title}</p>
            <p className="text-cyber-silver/70 leading-relaxed">{out.leadMagnet?.description}</p>
          </div>
          <div className="border border-cyber-cyan/15 bg-cyber-black/40 p-4 rounded">
            <p className="text-cyber-cyan font-bold mb-2">&gt; PIPELINE FUNNEL MAP</p>
            <div className="space-y-2.5">
              {out.funnelPlan?.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-cyber-violet font-semibold min-w-[90px] shrink-0">[{item.stage.toUpperCase()}]</span>
                  <span className="text-cyber-silver/80">{item.action}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-cyber-cyan/10 bg-cyber-black/40 p-4 rounded">
              <p className="text-cyber-cyan font-bold mb-2">&gt; OUTREACH MATRIX</p>
              <div className="space-y-2">
                {out.outreachStrategy?.map((item, i) => (
                  <div key={i} className="border-l border-cyber-violet/30 pl-2 py-0.5">
                    <span className="text-cyber-violet block font-bold">{item.channel.toUpperCase()}</span>
                    <span className="text-cyber-silver/70 leading-relaxed">{item.message}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-cyber-cyan/10 bg-cyber-black/40 p-4 rounded">
              <p className="text-cyber-cyan font-bold mb-2">&gt; SPRINT STRATEGY</p>
              <div className="space-y-2">
                {out.conversionPlan?.map((item, i) => (
                  <div key={i} className="flex justify-between py-1 border-b border-white/5 last:border-0">
                    <span className="text-cyber-cyan/70 font-semibold">{item.step}</span>
                    <span className="text-cyber-silver/80 text-right">{item.tactic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (selectedAgent.id === "content-generator") {
      return (
        <div className="space-y-4 text-xs font-mono">
          <div className="border border-cyber-cyan/20 bg-cyber-black/40 p-4 rounded">
            <p className="text-cyber-cyan font-bold mb-2">&gt; GENERATED BODY COPY</p>
            <pre className="text-cyber-silver/90 whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto pr-2 scrollbar-thin">
              {out.content}
            </pre>
          </div>
          <div className="border border-cyber-cyan/15 bg-cyber-black/40 p-4 rounded">
            <p className="text-cyber-cyan font-bold mb-2">&gt; HOOK VARIATIONS</p>
            <div className="space-y-1">
              {out.hookIdeas?.map((hook, i) => (
                <p key={i} className="text-cyber-silver/70 italic py-1 border-b border-white/5 last:border-0">
                  &gt; "{hook}"
                </p>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-cyber-cyan/10 bg-cyber-black/40 p-4 rounded">
              <p className="text-cyber-cyan font-bold mb-2">&gt; CALLS TO ACTION</p>
              <div className="space-y-1.5">
                {out.ctaSuggestions?.map((cta, i) => (
                  <div key={i} className="text-cyber-silver/80 bg-cyber-violet/5 border border-cyber-violet/20 px-2 py-1 rounded">
                    {cta}
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-cyber-cyan/10 bg-cyber-black/40 p-4 rounded">
              <p className="text-cyber-cyan font-bold mb-2">&gt; BRAND HASHTAGS</p>
              <div className="flex flex-wrap gap-1.5">
                {out.hashtags?.map((tag, i) => (
                  <span key={i} className="text-cyber-cyan bg-cyber-cyan/5 px-2 py-0.5 border border-cyber-cyan/20 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (selectedAgent.id === "sales-closing") {
      return (
        <div className="space-y-4 text-xs font-mono">
          <div className="border border-cyber-cyan/20 bg-cyber-black/40 p-4 rounded">
            <p className="text-cyber-cyan font-bold mb-1">&gt; OBJECTION CONFLICT PROFILE</p>
            <p className="text-cyber-violet italic mb-2">Q: "{out.objectionHandling?.objection}"</p>
            <p className="text-cyber-silver/90 leading-relaxed">&gt; Response: {out.objectionHandling?.response}</p>
          </div>
          <div className="border border-cyber-cyan/15 bg-cyber-black/40 p-4 rounded">
            <p className="text-cyber-cyan font-bold mb-2">&gt; CLOSING SCRIPT FRAMEWORK</p>
            <pre className="text-cyber-silver/90 whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto">
              {out.closingScript}
            </pre>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-cyber-cyan/10 bg-cyber-black/40 p-4 rounded">
              <p className="text-cyber-cyan font-bold mb-2">&gt; URGENCY MATRIX PROMPTS</p>
              <ul className="space-y-1.5">
                {out.urgencyStrategy?.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-cyber-silver/70">
                    <span className="text-cyber-cyan font-bold">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-cyber-cyan/10 bg-cyber-black/40 p-4 rounded">
              <p className="text-cyber-cyan font-bold mb-2">&gt; FOLLOW UP SEQUENCE</p>
              <div className="space-y-1">
                {out.followUpPlan?.map((item, i) => (
                  <p key={i} className="text-cyber-silver/80 py-0.5 border-b border-white/5 last:border-0">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (selectedAgent.id === "customer-support") {
      return (
        <div className="space-y-4 text-xs font-mono">
          <div className="border border-cyber-cyan/20 bg-cyber-black/40 p-4 rounded">
            <p className="text-cyber-cyan font-bold mb-2">&gt; DRAFT EMAIL REPLY</p>
            <pre className="text-cyber-silver/90 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
              {out.replyDraft}
            </pre>
          </div>
          <div className="border border-cyber-cyan/15 bg-cyber-black/40 p-4 rounded">
            <p className="text-cyber-cyan font-bold mb-2">&gt; STEP-BY-STEP RESOLUTION SEQUENCE</p>
            <div className="space-y-1.5">
              {out.resolutionSteps?.map((step, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-cyber-cyan font-bold">[0{i + 1}]</span>
                  <span className="text-cyber-silver/80">{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-cyber-cyan/10 bg-cyber-black/40 p-4 rounded">
              <p className="text-cyber-cyan font-bold mb-2">&gt; ESCALATION CHAIN</p>
              <div className="space-y-1">
                {out.escalationPath?.map((item, i) => (
                  <p key={i} className="text-cyber-silver/70 py-0.5">
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="border border-cyber-cyan/10 bg-cyber-black/40 p-4 rounded">
              <p className="text-cyber-cyan font-bold mb-2">&gt; RETENTION METRIC TIPS</p>
              <ul className="space-y-1 text-cyber-silver/70">
                {out.satisfactionTips?.map((tip, i) => (
                  <li key={i} className="flex gap-1.5">
                    <span className="text-cyber-violet font-bold">&gt;</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 cyber-grid relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F14]/20 via-[#0B0F14]/75 to-[#0B0F14] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10 space-y-8">
        
        {/* Workspace Toolbar / Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-cyber-cyan/10 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 border border-cyber-cyan/30 text-cyber-cyan font-space text-[10px] font-semibold tracking-widest rounded bg-cyber-cyan/5">
                SECURE AGENT LINK
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
              <span className="text-cyber-silver/40 font-space text-xs">WORKSTATION STABLE</span>
            </div>
            <h1 className="font-space text-3xl font-extrabold tracking-wider text-white">
              NEXUS <span className="text-cyber-cyan">//</span> CORE_WORKSPACE
            </h1>
            <p className="text-cyber-silver/60 text-sm mt-1 max-w-xl text-justify">
              Configure parameters, orchestrate threads, and monitor prompt compilation metrics on standalone neural nodes.
            </p>
          </div>
          
          {/* Status logs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 border border-cyber-cyan/10 rounded bg-cyber-graphite/40">
            <div>
              <span className="text-[10px] text-cyber-silver/40 block font-space">CPU STATUS</span>
              <span className="text-xs font-space font-bold text-cyber-cyan flex items-center gap-1.5 mt-0.5">
                <Activity className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" /> NOMINAL
              </span>
            </div>
            <div>
              <span className="text-[10px] text-cyber-silver/40 block font-space">ACTIVE NODES</span>
              <span className="text-xs font-space font-bold text-white mt-0.5 block">04 / 04</span>
            </div>
            <div>
              <span className="text-[10px] text-cyber-silver/40 block font-space">NET RATIO</span>
              <span className="text-xs font-space font-bold text-cyber-violet mt-0.5 block">42 ms</span>
            </div>
            <div>
              <span className="text-[10px] text-cyber-silver/40 block font-space">ENCRYPTION</span>
              <span className="text-xs font-space font-bold text-emerald-400 mt-0.5 block">AES-256</span>
            </div>
          </div>
        </div>

        {/* 3-Column Workspace Layout */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* COLUMN 1: Agent Select & Input Panel (Col span: 4) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Agent Profile Selector */}
            <div className="border border-cyber-cyan/15 rounded bg-[#151A21]/70 p-5 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <h3 className="font-space text-xs font-bold text-cyber-silver/50 tracking-wider mb-4 uppercase">
                // SELECT AGENT PROFILE
              </h3>
              <div className="space-y-3">
                {agents.map((agent) => {
                  const Icon = agent.icon;
                  const isSelected = selectedAgent.id === agent.id;
                  return (
                    <button
                      key={agent.id}
                      onClick={() => setSelectedAgent(agent)}
                      className={`w-full text-left p-3.5 rounded border transition-all flex items-center gap-3.5 relative overflow-hidden group ${
                        isSelected
                          ? "border-cyber-cyan/40 bg-cyber-cyan/5 shadow-[inset_0_0_10px_rgba(0,229,255,0.05)]"
                          : "border-white/5 bg-cyber-black/20 hover:border-cyber-cyan/20 hover:bg-cyber-black/40"
                      }`}
                    >
                      {/* Active glow side strip */}
                      {isSelected && (
                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-cyber-cyan" />
                      )}
                      
                      <div className={`w-9 h-9 rounded flex items-center justify-center border transition-colors ${
                        isSelected 
                          ? "border-cyber-cyan/30 bg-cyber-cyan/10 text-cyber-cyan" 
                          : "border-white/10 bg-cyber-black/30 text-cyber-silver/50 group-hover:text-cyber-cyan group-hover:border-cyber-cyan/20"
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-semibold tracking-wide block truncate ${
                            isSelected ? "text-white font-bold" : "text-cyber-silver/70 group-hover:text-white"
                          }`}>
                            {agent.title}
                          </span>
                          <span className="text-[9px] font-space text-cyber-silver/30">{agent.version}</span>
                        </div>
                        <span className="text-[11px] text-cyber-silver/50 truncate block mt-0.5">
                          {agent.description}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input Parameter Form Card */}
            <div className="border border-cyber-cyan/15 rounded bg-[#151A21]/70 p-5 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
                <h3 className="font-space text-xs font-bold text-cyber-silver/50 tracking-wider uppercase">
                  // INPUT MODULE PARAMETERS
                </h3>
                <span className="text-[10px] font-space text-cyber-cyan/70">PROMPT ENGINE ACTIVE</span>
              </div>
              
              <div className="space-y-4">
                {selectedAgent.inputs.map((input) => (
                  <div key={input.key} className="space-y-1.5">
                    <label className="text-xs text-cyber-silver/60 font-space uppercase block tracking-wider">
                      {input.label}
                    </label>
                    {input.type === "select" ? (
                      <select
                        value={inputs[input.key] || ""}
                        onChange={(e) => setInputs({ ...inputs, [input.key]: e.target.value })}
                        className="w-full bg-cyber-black border border-white/10 rounded px-3 py-2 text-white text-xs font-mono focus:outline-none focus:border-cyber-cyan/50 transition-colors"
                      >
                        {input.options?.map((opt) => (
                          <option key={opt} value={opt.toLowerCase()} className="bg-cyber-graphite">
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : input.type === "textarea" ? (
                      <textarea
                        value={inputs[input.key] || ""}
                        onChange={(e) => setInputs({ ...inputs, [input.key]: e.target.value })}
                        placeholder={input.placeholder}
                        rows={3}
                        className="w-full bg-cyber-black border border-white/10 rounded px-3 py-2 text-white text-xs font-mono placeholder-cyber-silver/30 focus:outline-none focus:border-cyber-cyan/50 transition-colors resize-none"
                      />
                    ) : (
                      <input
                        type="text"
                        value={inputs[input.key] || ""}
                        onChange={(e) => setInputs({ ...inputs, [input.key]: e.target.value })}
                        placeholder={input.placeholder}
                        className="w-full bg-cyber-black border border-white/10 rounded px-3 py-2 text-white text-xs font-mono placeholder-cyber-silver/30 focus:outline-none focus:border-cyber-cyan/50 transition-colors"
                      />
                    )}
                  </div>
                ))}
                
                {/* Execute Button */}
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || Object.values(inputs).some(val => val === "")}
                  className="w-full mt-6 py-3.5 rounded border border-cyber-cyan/30 text-cyber-cyan bg-cyber-cyan/5 text-xs font-space font-bold tracking-widest hover:bg-cyber-cyan/15 active:bg-cyber-cyan/20 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent shadow-cyan flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-cyber-cyan" />
                      COMPILING THREAD THETA...
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-cyber-cyan" />
                      ENGAGE AGENT ENGINE
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Terminal Console & Workspace Core (Col span: 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Output Workspace Console */}
            <div className="border border-cyber-cyan/15 rounded bg-cyber-graphite/70 flex flex-col min-h-[500px] shadow-[0_0_20px_rgba(0,0,0,0.6)] overflow-hidden">
              
              {/* Terminal header */}
              <div className="bg-cyber-black px-4 py-3 flex items-center justify-between border-b border-cyber-cyan/10">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[10px] font-space text-cyber-silver/40 font-bold ml-2 tracking-widest uppercase">
                    CONSOLE_OUTPUT // {selectedAgent.id.replace(/-/g, '_')}
                  </span>
                </div>
                
                {/* Toggles */}
                {output && (
                  <div className="flex items-center border border-white/10 rounded overflow-hidden">
                    <button
                      onClick={() => setViewMode("render")}
                      className={`px-2 py-1 text-[9px] font-space tracking-wider border-r border-white/10 transition-colors ${
                        viewMode === "render"
                          ? "bg-cyber-cyan/15 text-cyber-cyan font-bold"
                          : "text-cyber-silver/50 hover:text-white"
                      }`}
                    >
                      RENDERED
                    </button>
                    <button
                      onClick={() => setViewMode("json")}
                      className={`px-2 py-1 text-[9px] font-space tracking-wider transition-colors ${
                        viewMode === "json"
                          ? "bg-cyber-cyan/15 text-cyber-cyan font-bold"
                          : "text-cyber-silver/50 hover:text-white"
                      }`}
                    >
                      RAW JSON
                    </button>
                  </div>
                )}
              </div>

              {/* Console Body */}
              <div className="flex-1 p-5 overflow-y-auto max-h-[460px] relative scrollbar-thin">
                
                {/* Cyber scanner animation line when generating */}
                {isGenerating && (
                  <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent shadow-glow-cyan animate-scanner z-20 pointer-events-none" />
                )}
                
                <AnimatePresence mode="wait">
                  {/* State 1: Idle (No output, not generating) */}
                  {!output && !isGenerating && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full min-h-[380px] flex items-center justify-center text-center font-mono text-xs text-cyber-silver/30"
                    >
                      <div className="space-y-4 max-w-sm">
                        <Terminal className="w-12 h-12 text-cyber-silver/20 mx-auto" />
                        <div>
                          <p className="text-cyber-silver/50 font-bold uppercase tracking-wider">&gt;&gt; CONSOLE STANDBY &lt;&lt;</p>
                          <p className="mt-2 text-cyber-silver/30 leading-relaxed text-[11px]">
                            SELECT AN ACTIVE AGENT INTERFACE ON THE LEFT, CONFIGURE THE INPUT FIELDS AND PRESS 'ENGAGE AGENT' TO COMPILE.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* State 2: Processing (Interactive logger) */}
                  {isGenerating && (
                    <motion.div
                      key="generating"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-2 font-mono text-[11px] text-cyber-cyan"
                    >
                      {consoleLogs.map((log, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.15 }}
                          className="flex items-start gap-1"
                        >
                          <span className="text-cyber-violet">&gt;&gt;</span>
                          <span className="leading-relaxed">{log}</span>
                        </motion.div>
                      ))}
                      <div className="flex items-center gap-1.5 mt-4 text-cyber-silver/60">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-cyber-cyan" />
                        <span>PROCESS: RESOLVING INTENT VECTORS...</span>
                      </div>
                      <div ref={outputEndRef} />
                    </motion.div>
                  )}

                  {/* State 3: Output rendering */}
                  {output && !isGenerating && (
                    <motion.div
                      key="output"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="h-full min-h-[380px]"
                    >
                      {viewMode === "render" ? (
                        renderConsoleOutput(output)
                      ) : (
                        <div className="bg-cyber-black/50 p-4 border border-white/5 rounded font-mono text-[11px] text-emerald-400 overflow-x-auto select-all max-h-[380px] scrollbar-thin">
                          <pre>{JSON.stringify(output, null, 2)}</pre>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Console Footer: Export Actions */}
              {output && !isGenerating && (
                <div className="bg-cyber-black px-4 py-3.5 border-t border-cyber-cyan/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={copyToClipboard}
                      className="px-3 py-1.5 rounded border border-white/15 bg-[#151A21] text-white hover:text-cyber-cyan hover:border-cyber-cyan/30 text-[10px] font-space font-bold tracking-wider transition-colors flex items-center gap-1.5"
                      title="Copy raw JSON"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" /> COPIED
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-cyber-silver" /> COPY JSON
                        </>
                      )}
                    </button>
                    
                    <button
                      onClick={downloadTextFile}
                      className="px-3 py-1.5 rounded border border-white/15 bg-[#151A21] text-white hover:text-cyber-cyan hover:border-cyber-cyan/30 text-[10px] font-space font-bold tracking-wider transition-colors flex items-center gap-1.5"
                      title="Download output payload"
                    >
                      <Download className="w-3.5 h-3.5 text-cyber-silver" /> DOWNLOAD
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      alert("API Dispatched! Token payload sent successfully to Nexus Webhook endpoint.");
                    }}
                    className="px-3.5 py-1.5 rounded border border-cyber-violet/30 text-cyber-violet bg-cyber-violet/5 hover:bg-cyber-violet/15 text-[10px] font-space font-bold tracking-wider transition-colors flex items-center gap-1.5"
                  >
                    <Share2 className="w-3.5 h-3.5" /> TRIGGER HOOK
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* COLUMN 3: Analytics View & Prompt History (Col span: 4) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Realtime Performance Analytics View */}
            <div className="border border-cyber-cyan/15 rounded bg-[#151A21]/70 p-5 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <h3 className="font-space text-xs font-bold text-cyber-silver/50 tracking-wider mb-4 uppercase flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyber-cyan animate-pulse" /> // PERFORMANCE METRICS
              </h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-cyber-black/40 border border-white/5 p-3 rounded">
                  <span className="text-[10px] text-cyber-silver/40 block font-space">NET LATENCY</span>
                  <span className="text-base font-space font-bold text-white mt-1 block">
                    {analytics.avgLatency} s
                  </span>
                </div>
                <div className="bg-cyber-black/40 border border-white/5 p-3 rounded">
                  <span className="text-[10px] text-cyber-silver/40 block font-space">TOKEN COST</span>
                  <span className="text-base font-space font-bold text-cyber-cyan mt-1 block">
                    ${analytics.cost}
                  </span>
                </div>
                <div className="bg-cyber-black/40 border border-white/5 p-3 rounded">
                  <span className="text-[10px] text-cyber-silver/40 block font-space">CONFIDENCE INDEX</span>
                  <span className="text-base font-space font-bold text-cyber-violet mt-1 block">
                    {analytics.reliability}%
                  </span>
                </div>
                <div className="bg-cyber-black/40 border border-white/5 p-3 rounded">
                  <span className="text-[10px] text-cyber-silver/40 block font-space">COMPUTE LOAD</span>
                  <span className="text-base font-space font-bold text-white mt-1 block">
                    {analytics.tokenCount} Tok
                  </span>
                </div>
              </div>

              {/* Custom SVG Line Graph */}
              <div className="border border-white/5 bg-cyber-black/50 p-4 rounded">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] text-cyber-silver/40 font-mono font-bold tracking-widest">SIGNAL LATENCY GRAPH</span>
                  <span className="text-[9px] text-emerald-400 font-mono">STABLE // OK</span>
                </div>
                <div className="h-24 w-full relative mt-2 flex items-end">
                  <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                    {/* Grid Lines */}
                    <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                    <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                    <line x1="0" y1="30" x2="100" y2="30" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                    
                    {/* Latency line plot */}
                    <path
                      d={`M 0 ${40 - analytics.callsData[0]/2} 
                         L 16.6 ${40 - analytics.callsData[1]/2} 
                         L 33.3 ${40 - analytics.callsData[2]/2} 
                         L 50 ${40 - analytics.callsData[3]/2} 
                         L 66.6 ${40 - analytics.callsData[4]/2} 
                         L 83.3 ${40 - analytics.callsData[5]/2} 
                         L 100 ${40 - analytics.callsData[6]/2}`}
                      fill="none"
                      stroke="#00E5FF"
                      strokeWidth="1.5"
                    />
                    
                    {/* Shadow gradient area under curve */}
                    <path
                      d={`M 0 ${40 - analytics.callsData[0]/2} 
                         L 16.6 ${40 - analytics.callsData[1]/2} 
                         L 33.3 ${40 - analytics.callsData[2]/2} 
                         L 50 ${40 - analytics.callsData[3]/2} 
                         L 66.6 ${40 - analytics.callsData[4]/2} 
                         L 83.3 ${40 - analytics.callsData[5]/2} 
                         L 100 ${40 - analytics.callsData[6]/2}
                         L 100 40 L 0 40 Z`}
                      fill="rgba(0, 229, 255, 0.04)"
                    />
                  </svg>
                </div>
                <div className="flex justify-between text-[8px] font-mono text-cyber-silver/30 mt-1">
                  <span>-7 CYCLES</span>
                  <span>CURRENT CYCLE</span>
                </div>
              </div>
            </div>

            {/* Prompt History Timeline */}
            <div className="border border-cyber-cyan/15 rounded bg-[#151A21]/70 p-5 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-space text-xs font-bold text-cyber-silver/50 tracking-wider uppercase flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyber-violet" /> // LOCAL THREAD CACHE
                </h3>
                {history.length > 0 && (
                  <button
                    onClick={clearHistory}
                    className="text-[9px] font-space text-rose-400/80 hover:text-rose-400 hover:underline tracking-wide uppercase transition-colors"
                  >
                    CLEAR CACHE
                  </button>
                )}
              </div>

              <div className="space-y-3.5 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
                <AnimatePresence>
                  {history.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center font-mono text-[10px] py-6 text-cyber-silver/30"
                    >
                      NO CACHED RUNS DETECTED.
                    </motion.div>
                  ) : (
                    history.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="p-3 border border-white/5 rounded bg-cyber-black/30 hover:border-cyber-cyan/20 hover:bg-cyber-black/50 transition-all flex items-start justify-between gap-3 group relative cursor-pointer"
                        onClick={() => loadHistoryItem(item)}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-cyber-cyan font-space font-bold tracking-wide">
                              {item.agentTitle.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-[9px] text-cyber-silver/40 font-mono mt-1 truncate">
                            Params: {JSON.stringify(item.inputs)}
                          </p>
                          <span className="text-[8px] text-cyber-silver/30 font-mono block mt-1">
                            LOG_ID: {item.id} // {item.timestamp}
                          </span>
                        </div>
                        <CornerDownRight className="w-3.5 h-3.5 text-cyber-silver/30 group-hover:text-cyber-cyan transition-colors self-center shrink-0" />
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
