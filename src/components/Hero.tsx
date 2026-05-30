import { motion } from "motion/react";
import { ArrowRight, Play, ShieldCheck, Zap, BarChart3 } from "lucide-react";

export function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-blue-400 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            <span>Payments Built For The Next Generation</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight text-white leading-[1.1] mb-6">
            Launch Faster. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Get Paid Instantly.</span>
          </h1>
          
          <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
            Accept payments, manage transfers, and scale your business with FlarePay's powerful, secure financial infrastructure designed for modern teams.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="#cta" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]">
              Get Early Access <ArrowRight className="w-5 h-5" />
            </a>
            <button className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2 transition-colors">
              <Play className="w-5 h-5" /> Watch Demo
            </button>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-1.5 font-medium"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Secure Transactions</div>
            <div className="flex items-center gap-1.5 font-medium"><Zap className="w-4 h-4 text-amber-400" /> 99.9% Uptime</div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          {/* Abstract Dashboard Mockup */}
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden relative z-10">
            <div className="h-12 border-b border-slate-800 flex items-center px-4 gap-2 bg-slate-950/50">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <div className="p-6">
              <div className="mb-6">
                <div className="text-slate-400 text-sm mb-1">Total Balance</div>
                <div className="text-4xl font-display font-bold text-white mb-4">$124,592.00</div>
                <div className="h-32 flex items-end gap-2">
                  {[40, 70, 45, 90, 65, 85, 110].map((height, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-blue-600/20 to-cyan-400/80 rounded-t-sm" style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Stripe Payout", amount: "+$4,200", icon: ArrowRight, color: "text-emerald-400" },
                  { name: "AWS Services", amount: "-$320", icon: BarChart3, color: "text-rose-400" }
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center">
                        <tx.icon className="w-5 h-5 text-slate-400" />
                      </div>
                      <div className="font-medium text-slate-200">{tx.name}</div>
                    </div>
                    <div className={`font-mono font-medium ${tx.color}`}>{tx.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Decorative elements behind */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-fuchsia-600/20 blur-[80px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}

export function SocialProof() {
  return (
    <section className="py-10 border-y border-slate-800 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-8 md:gap-24 items-center">
          <div className="text-center">
            <div className="text-3xl font-display font-bold text-white mb-1">10,000+</div>
            <div className="text-sm text-slate-400 uppercase tracking-widest font-medium">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-display font-bold text-white mb-1">$2B+</div>
            <div className="text-sm text-slate-400 uppercase tracking-widest font-medium">Millions Processed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl flex items-center justify-center gap-1 font-display font-bold text-white mb-1">
              4.9/5 <svg className="w-6 h-6 text-amber-400 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            </div>
            <div className="text-sm text-slate-400 uppercase tracking-widest font-medium">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}
