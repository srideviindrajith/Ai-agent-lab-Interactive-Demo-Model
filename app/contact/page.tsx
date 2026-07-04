"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle,
  User,
  Briefcase,
  MessageSquare,
  Terminal,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    requirement: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", business: "", requirement: "" });
    setIsSubmitted(false);
  };

  return (
    <div className="pt-24 pb-16 px-4 md:px-8 min-h-screen cyber-grid relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F14]/20 via-[#0B0F14]/75 to-[#0B0F14] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-cyber-cyan/30 bg-cyber-cyan/5 mb-6 font-space">
            <Terminal className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="text-[10px] text-cyber-cyan font-bold tracking-widest uppercase">COMMS_LINK // APERTURE ACTIVE</span>
          </div>
          <h1 className="font-space text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Establish <span className="text-gradient-cyan-violet">Telemetry Connection</span>
          </h1>
          <p className="text-cyber-silver/60 max-w-2xl mx-auto text-sm">
            Forward your requirements to our core network coordinators. Open a direct telemetry stream to request customized agent configurations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          
          {/* Info cards panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="border border-white/5 bg-[#151A21]/60 rounded p-6 shadow-[0_0_10px_rgba(0,0,0,0.3)] hover:border-cyber-cyan/20 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-11 h-11 rounded border border-cyber-cyan/35 bg-cyber-cyan/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-cyber-cyan" />
                </div>
                <div>
                  <h3 className="font-space font-bold text-white text-sm">SECURE MAIL</h3>
                  <p className="text-cyber-silver/50 text-[10px] font-mono uppercase">24HR Telemetry Response</p>
                </div>
              </div>
              <a href="mailto:comms@nexusagents.io" className="text-cyber-cyan font-mono text-sm hover:underline">
                comms@nexusagents.io
              </a>
            </div>

            <div className="border border-white/5 bg-[#151A21]/60 rounded p-6 shadow-[0_0_10px_rgba(0,0,0,0.3)] hover:border-cyber-cyan/20 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-11 h-11 rounded border border-cyber-cyan/35 bg-cyber-cyan/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-cyber-cyan" />
                </div>
                <div>
                  <h3 className="font-space font-bold text-white text-sm">VOIP CALL HANDSHAKE</h3>
                  <p className="text-cyber-silver/50 text-[10px] font-mono uppercase">Mon-Fri, 9am-6pm EST</p>
                </div>
              </div>
              <a href="tel:+15551234567" className="text-cyber-cyan font-mono text-sm hover:underline">
                +1 (555) 123-4567
              </a>
            </div>

            <div className="border border-white/5 bg-[#151A21]/60 rounded p-6 shadow-[0_0_10px_rgba(0,0,0,0.3)] hover:border-cyber-cyan/20 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-11 h-11 rounded border border-cyber-cyan/35 bg-cyber-cyan/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-cyber-cyan" />
                </div>
                <div>
                  <h3 className="font-space font-bold text-white text-sm">PHYSICAL HEADQUARTERS</h3>
                  <p className="text-cyber-silver/50 text-[10px] font-mono uppercase">Operational coordinate</p>
                </div>
              </div>
              <p className="text-cyber-silver/70 text-xs font-mono leading-relaxed">
                123 AI Innovation Drive<br />
                San Francisco, CA 94102<br />
                United States
              </p>
            </div>

            <div className="border border-cyber-violet/30 bg-[#151A21]/70 rounded p-6 shadow-[0_0_15px_rgba(139,92,246,0.1)] bg-gradient-to-br from-cyber-violet/5 to-transparent">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded border border-cyber-violet/35 bg-cyber-violet/10 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-cyber-violet" />
                </div>
                <div>
                  <h3 className="font-space font-bold text-white text-sm">ENTERPRISE COMMISSIONS</h3>
                  <p className="text-cyber-silver/50 text-[10px] font-mono uppercase">Request custom nodes</p>
                </div>
              </div>
              <a href="#" className="mt-4 block text-center py-2.5 rounded border border-cyber-violet/40 text-cyber-violet hover:bg-cyber-violet/10 text-xs font-space font-bold tracking-widest transition-all">
                REQUEST CUSTOM NODE
              </a>
            </div>
          </motion.div>

          {/* Form panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="border border-cyber-cyan/15 rounded bg-[#151A21]/70 p-8 shadow-[0_0_20px_rgba(0,0,0,0.6)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-cyan/5 rounded-full blur-3xl -z-10" />

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="relative space-y-6"
                  >
                    <div className="flex items-center gap-3 mb-6 pb-2 border-b border-white/5">
                      <MessageSquare className="w-5 h-5 text-cyber-cyan" />
                      <h2 className="font-space text-lg font-bold text-white tracking-wide">SEND TRANSMISSION</h2>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-cyber-silver/60 font-space uppercase tracking-wider font-bold">
                          Full Name
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Alexis Thorne"
                            required
                            className="w-full bg-cyber-black border border-white/10 rounded px-3 py-2.5 text-white text-xs font-mono placeholder-cyber-silver/30 focus:outline-none focus:border-cyber-cyan/50 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] text-cyber-silver/60 font-space uppercase tracking-wider font-bold">
                          Comms Email
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. alexis@corp.io"
                          required
                          className="w-full bg-cyber-black border border-white/10 rounded px-3 py-2.5 text-white text-xs font-mono placeholder-cyber-silver/30 focus:outline-none focus:border-cyber-cyan/50 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-cyber-silver/60 font-space uppercase tracking-wider font-bold">
                        Business Domain
                      </label>
                      <input
                        type="text"
                        value={formData.business}
                        onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                        placeholder="e.g. Cyber Security, Robotics, SaaS"
                        required
                        className="w-full bg-cyber-black border border-white/10 rounded px-3 py-2.5 text-white text-xs font-mono placeholder-cyber-silver/30 focus:outline-none focus:border-cyber-cyan/50 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-cyber-silver/60 font-space uppercase tracking-wider font-bold">
                        Requirement Telemetry Details
                      </label>
                      <textarea
                        value={formData.requirement}
                        onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                        placeholder="Describe your compute limits, vector database integrations, or custom agent triggers..."
                        rows={5}
                        required
                        className="w-full bg-cyber-black border border-white/10 rounded px-3 py-2.5 text-white text-xs font-mono placeholder-cyber-silver/30 focus:outline-none focus:border-cyber-cyan/50 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded border border-cyber-cyan/35 text-cyber-cyan bg-cyber-cyan/5 text-xs font-space font-bold tracking-widest hover:bg-cyber-cyan/15 transition-all shadow-cyan disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-cyber-cyan" />
                          BROADCASTING TRANSCRIPT...
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          DISPATCH MESSAGE
                        </>
                      )}
                    </button>

                    <p className="text-center text-cyber-silver/30 font-mono text-[9px]">
                      // TRANSMISSION ENCRYPTED VIA END-TO-END SECURITIES.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded border border-emerald-500/35 bg-emerald-500/10 flex items-center justify-center mx-auto mb-6 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                      <CheckCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="font-space text-xl font-extrabold text-white mb-2">TRANSMISSION LOADED!</h3>
                    <p className="text-cyber-silver/60 text-xs leading-relaxed max-w-sm mx-auto mb-8 text-justify">
                      Telemetry handshake established. Communication coordinates have been received. Network engineers will reply within 1 cycle.
                    </p>
                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded border border-white/10 text-white font-space hover:bg-white/10 text-xs tracking-wider transition-colors"
                    >
                      SEND ANOTHER PAYLOAD
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
