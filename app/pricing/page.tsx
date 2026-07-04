"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Building2, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter Module",
    description: "Perfect for testing neural agents on small operational structures.",
    price: "$49",
    period: "/month",
    features: [
      "1 Active AI Agent profile",
      "1,000 generations per cycle",
      "Standard workstation log access",
      "Security socket support",
      "Sandbox API access",
      "Standard compiler rate limit",
    ],
    cta: "INITIALIZE LICENSE",
    popular: false,
    borderColor: "border-white/5",
  },
  {
    name: "Orchestrator Pro",
    description: "Full workspace deployment for growing teams and automated nodes.",
    price: "$149",
    period: "/month",
    features: [
      "All 4 active AI Agent profiles",
      "10,000 generations per cycle",
      "Real-time analytics & graphs",
      "Secure webhook dispatchers",
      "Dedicated API gateway",
      "Unlimited history logs",
      "Prioritized compilation queue",
      "Multi-seat socket keys (3 seats)",
    ],
    cta: "ACTIVATE SUITE",
    popular: true,
    borderColor: "border-cyber-cyan/30",
  },
  {
    name: "Enterprise Core",
    description: "Custom AI training, local deployment models, and dedicated nodes.",
    price: "Custom",
    period: "",
    features: [
      "Unlimited active AI Agent profiles",
      "Unlimited runtime execution",
      "White-label node endpoints",
      "Dedicated server hardware",
      "Private vector storage keys",
      "On-premise Docker deployment",
      "99.99% Node SLA guarantee",
      "Hardware security keys (FIDO2)",
      "Dedicated operational support",
    ],
    cta: "CONTACT COMMAND",
    popular: false,
    borderColor: "border-white/5",
  },
];

const faqs = [
  {
    question: "How is an agent 'generation' calculated?",
    answer: "Every compilation run triggered from the workstation console registers as one generation. This processes all parameters and delivers complete structured log matrices in either Rendered or Raw JSON layouts.",
  },
  {
    question: "Can I swap or hot-reload agent profiles?",
    answer: "Absolutely. You can modify active licenses or scale subscription threads dynamically from the client portal. Profile changes resolve in real-time.",
  },
  {
    question: "Do you offer sandbox credentials for developers?",
    answer: "Yes, all plans include API integration tokens to dispatch workstation runs remotely. Request headers and payload formats match the output panel logs.",
  },
  {
    question: "How secure is the client transaction socket?",
    answer: "Every telemetry link, API handshake, and data transfer is encrypted under end-to-end TLS 1.3/AES-256 standard protocols. No prompts are stored without license credentials.",
  },
];

export default function PricingPage() {
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  return (
    <div className="pt-24 pb-16 px-4 md:px-8 min-h-screen cyber-grid relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F14]/20 via-[#0B0F14]/75 to-[#0B0F14] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-cyber-cyan/30 bg-cyber-cyan/5 mb-6 font-space">
            <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="text-[10px] text-cyber-cyan font-bold tracking-widest uppercase">LICENSE_TIERS // STATUS: ONLINE</span>
          </div>
          <h1 className="font-space text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Select Your <span className="text-gradient-cyan-violet">Compute Scale</span>
          </h1>
          <p className="text-cyber-silver/60 max-w-2xl mx-auto text-sm">
            Operationalize agent profiles with flexible, transparent compiler limits. Scale nodes or hot-reload subscriptions instantly.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredPlan(plan.name)}
              onMouseLeave={() => setHoveredPlan(null)}
              className="flex"
            >
              <div
                className={`relative flex flex-col w-full rounded border bg-[#151A21]/70 transition-all duration-300 overflow-hidden ${
                  plan.borderColor
                } ${
                  plan.popular 
                    ? "shadow-[0_0_25px_rgba(0,229,255,0.15)] bg-cyber-graphite/80" 
                    : "shadow-[0_0_15px_rgba(0,0,0,0.4)]"
                } ${
                  hoveredPlan === plan.name 
                    ? plan.popular 
                      ? "shadow-[0_0_30px_rgba(0,229,255,0.25)] border-cyber-cyan" 
                      : "border-cyber-violet/50 shadow-[0_0_20px_rgba(139,92,246,0.15)]"
                    : ""
                }`}
              >
                {/* Popular indicator */}
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-cyber-cyan px-3 py-1 rounded-bl">
                    <span className="text-[9px] font-space font-extrabold text-cyber-black tracking-widest">
                      POPULAR_NODE
                    </span>
                  </div>
                )}

                {/* Card Top Details */}
                <div className="p-6 border-b border-white/5 bg-cyber-black/25">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 rounded border flex items-center justify-center ${
                      plan.popular 
                        ? "border-cyber-cyan/35 bg-cyber-cyan/10 text-cyber-cyan" 
                        : "border-white/10 bg-cyber-black text-cyber-silver/60"
                    }`}>
                      {plan.name.includes("Starter") && <Zap className="w-5 h-5" />}
                      {plan.name.includes("Orchestrator") && <Sparkles className="w-5 h-5" />}
                      {plan.name.includes("Enterprise") && <Building2 className="w-5 h-5" />}
                    </div>
                    <h3 className="text-lg font-space font-extrabold text-white tracking-wide">{plan.name}</h3>
                  </div>
                  
                  <p className="text-cyber-silver/60 text-xs mt-3 leading-relaxed min-h-[32px]">{plan.description}</p>
                </div>

                {/* Pricing values */}
                <div className="px-6 py-4 border-b border-white/5 bg-cyber-black/10">
                  <div className="flex items-baseline">
                    <span className="text-3xl font-space font-extrabold text-white">{plan.price}</span>
                    <span className="text-cyber-silver/40 text-xs ml-1 font-space">{plan.period}</span>
                  </div>
                </div>

                {/* Features list */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.popular ? "text-cyber-cyan" : "text-cyber-silver/40"
                        }`} />
                        <span className="text-cyber-silver/85 text-xs font-mono">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3.5 rounded border text-[11px] font-space font-bold tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                      plan.popular
                        ? "border-cyber-cyan/40 bg-cyber-cyan/5 text-cyber-cyan hover:bg-cyber-cyan/15 hover:shadow-cyan"
                        : "border-white/10 bg-cyber-black/30 text-cyber-silver/70 hover:border-cyber-violet/40 hover:text-cyber-violet hover:bg-cyber-violet/5"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enterprise custom widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-24"
        >
          <div className="border border-cyber-cyan/15 rounded bg-[#151A21]/70 p-8 md:p-12 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h2 className="text-2xl font-space font-extrabold text-white tracking-wide">
                  COMPUTE WORKSTATION VECTORS
                </h2>
                <p className="text-cyber-silver/60 text-sm leading-relaxed text-justify">
                  Our core solutions engineers can coordinate bespoke local deployments, fine-tune models on proprietary document catalogs, and manage isolated virtual instances on compliant enterprise cloud sectors.
                </p>
                <ul className="space-y-2 font-mono text-xs">
                  <li className="flex items-center gap-2 text-cyber-silver/80">
                    <Check className="w-4 h-4 text-cyber-violet" />
                    Dedicated operational engineers
                  </li>
                  <li className="flex items-center gap-2 text-cyber-silver/80">
                    <Check className="w-4 h-4 text-cyber-violet" />
                    Private domain model weights
                  </li>
                  <li className="flex items-center gap-2 text-cyber-silver/80">
                    <Check className="w-4 h-4 text-cyber-violet" />
                    Docker container isolation models
                  </li>
                  <li className="flex items-center gap-2 text-cyber-silver/80">
                    <Check className="w-4 h-4 text-cyber-violet" />
                    Node telemetry support logs
                  </li>
                </ul>
              </div>
              
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-56 h-56 rounded border border-cyber-cyan/20 bg-cyber-black/80 flex items-center justify-center shadow-[0_0_25px_rgba(0,229,255,0.08)]">
                    <Building2 className="w-16 h-16 text-cyber-cyan animate-pulse" />
                  </div>
                  <div className="absolute inset-0 rounded bg-cyber-cyan/5 blur-2xl -z-10" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-space font-extrabold text-white text-center mb-12 tracking-wide">// WORKSPACE FREQUENTLY ASKED LOGS</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="border border-white/5 bg-[#151A21]/50 rounded p-6 shadow-[0_0_10px_rgba(0,0,0,0.3)] hover:border-cyber-cyan/15 transition-colors group"
              >
                <h3 className="text-white font-space font-bold tracking-wide mb-2 group-hover:text-cyber-cyan transition-colors">&gt; {faq.question}</h3>
                <p className="text-cyber-silver/60 text-xs leading-relaxed text-justify">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
