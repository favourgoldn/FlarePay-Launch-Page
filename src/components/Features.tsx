import { motion } from "motion/react";
import { X, Check } from "lucide-react";
import { Zap, BarChart3, Shield, Code2, LineChart, Globe2 } from "lucide-react";

export function Problem() {
  return (
    <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
          Managing Payments <br className="hidden sm:block" /> Shouldn't Be This Difficult
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Legacy banking and fragmented payment tools are slowing you down with high fees, manual work, and unpredictable settlement times.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* The Old Way */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 lg:p-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 blur-[50px] rounded-full group-hover:bg-rose-500/20 transition-colors" />
          <h3 className="text-xl font-semibold text-slate-300 mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">Old</span>
            The Old Way
          </h3>
          <ul className="space-y-4">
            {["Slow 3-5 day transfers", "High hidden transaction fees", "Complex integrations taking weeks", "Poor, disconnected reporting", "Multiple tools required"].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span className="text-slate-400">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* The FlarePay Way */}
        <div className="bg-gradient-to-b from-blue-900/40 to-slate-900 border border-blue-500/30 rounded-3xl p-8 lg:p-10 relative overflow-hidden shadow-[0_0_40px_rgba(37,99,235,0.1)]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 blur-[50px] rounded-full" />
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">New</span>
            The FlarePay Way
          </h3>
          <ul className="space-y-4">
            {["Instant global settlements", "Transparent, low flat pricing", "Developer-ready APIs in minutes", "Real-time, unified dashboard", "All-in-one financial stack"].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-slate-200">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const solutionFeatures = [
  { icon: Zap, title: "Instant Payments", desc: "Send and receive funds quickly with optimized routing networks." },
  { icon: BarChart3, title: "Smart Analytics", desc: "Track every transaction and identify trends in real-time." },
  { icon: Shield, title: "Secure Infrastructure", desc: "Enterprise-grade protection with end-to-end encryption." },
  { icon: Code2, title: "Easy Integration", desc: "Developer-friendly APIs and SDKs to get you up and running." },
  { icon: LineChart, title: "Automated Reporting", desc: "Export real-time financial insights and accounting sync." },
  { icon: Globe2, title: "Global Reach", desc: "Accept payments in 130+ currencies worldwide effortlessly." },
];

export function Solution() {
  return (
    <section className="py-24 bg-slate-900/50 relative border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Everything You Need <br className="hidden sm:block"/> In One Platform</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            FlarePay replaces your fragmented financial stack with a unified, modern infrastructure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutionFeatures.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-slate-950 border border-slate-800 hover:border-slate-700 p-8 rounded-3xl group transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 group-hover:border-blue-500/50 group-hover:text-blue-400 transition-colors">
                <f.icon className="w-6 h-6 text-slate-400 group-hover:text-cyan-400 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Why Businesses Choose FlarePay</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
           {[
             { title: "Lower Operational Costs", desc: "Save up to 40% on processing fees and eliminate hidden banking charges." },
             { title: "Improved Cash Flow", desc: "With instant settlements, the money is fully yours the moment the transaction completes." },
             { title: "Increase Revenue", desc: "Higher conversion rates at checkout with beautiful UI and local payment methods." }
           ].map((item, i) => (
             <div key={i} className="flex flex-col items-center text-center">
               <div className="w-16 h-16 rounded-full bg-blue-900/20 flex items-center justify-center text-blue-400 mb-6 border border-blue-500/20">
                 <span className="text-2xl font-bold">{i+1}</span>
               </div>
               <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
               <p className="text-slate-400 leading-relaxed">{item.desc}</p>
             </div>
           ))}
        </div>
    </section>
  );
}
