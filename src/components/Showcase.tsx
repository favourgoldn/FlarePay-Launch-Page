import { motion } from "motion/react";
import { Laptop, Smartphone, CreditCard, ArrowRight } from "lucide-react";

export function Showcase() {
  return (
    <section id="showcase" className="py-24 bg-slate-950 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">A Beautiful Experience <br className="hidden sm:block"/> On Every Device</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-2xl relative"
          >
             <div className="absolute top-4 left-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
             </div>
             <div className="h-8 border-b border-slate-800 mb-4" />
             {/* Fake Dashboard */}
             <div className="bg-slate-950 rounded-xl p-8 grid sm:grid-cols-2 gap-8 min-h-[400px]">
                <div>
                  <div className="text-slate-400 mb-2">Revenue Growth</div>
                  <div className="text-4xl font-display font-bold text-white mb-8">$842k<span className="text-emerald-400 text-lg ml-2">+24%</span></div>
                  <div className="flex items-end gap-3 h-32 w-full">
                     {[20, 30, 25, 40, 60, 50, 80, 90, 70, 100].map((h, i) => (
                       <div key={i} className="flex-1 bg-blue-500/80 rounded-t-sm" style={{ height: `${h}%`}} />
                     ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-slate-400 mb-2">Recent Customers</div>
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="flex items-center gap-4 bg-slate-900 p-3 rounded-lg border border-slate-800">
                      <div className="w-10 h-10 rounded-full bg-slate-800" />
                      <div className="flex-1">
                        <div className="h-3 w-20 bg-slate-700 rounded mb-2" />
                        <div className="h-2 w-32 bg-slate-800 rounded" />
                      </div>
                      <div className="text-slate-300 font-mono text-sm">+$4{i}9.00</div>
                    </div>
                  ))}
                </div>
             </div>
             <div className="mt-6 flex items-center justify-center gap-2 text-slate-400 font-medium">
               <Laptop className="w-5 h-5" /> Desktop Dashboard
             </div>
          </motion.div>

          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 40 }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-slate-900 border border-slate-800 rounded-[40px] p-2 shadow-2xl mx-auto w-full max-w-[320px] aspect-[1/2] relative flex flex-col"
          >
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-slate-950 rounded-b-2xl z-20" />
             <div className="bg-slate-950 flex-1 rounded-[32px] overflow-hidden p-6 pt-12 flex flex-col relative z-10">
                <div className="mb-8">
                  <div className="text-slate-400 text-sm mb-1 text-center">Available Balance</div>
                  <div className="text-3xl font-display font-bold text-white text-center">$12,400.50</div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="aspect-square bg-blue-600/20 text-blue-400 border border-blue-500/20 rounded-2xl flex flex-col items-center justify-center gap-2">
                    <ArrowRight className="w-6 h-6 -rotate-45" />
                    <span className="text-sm font-medium">Send</span>
                  </div>
                  <div className="aspect-square bg-slate-900 text-slate-300 border border-slate-800 rounded-2xl flex flex-col items-center justify-center gap-2">
                    <ArrowRight className="w-6 h-6 rotate-135" />
                    <span className="text-sm font-medium">Receive</span>
                  </div>
                </div>
                <div className="flex-1 bg-slate-900 rounded-2xl border border-slate-800 p-4">
                  <div className="text-sm text-slate-400 mb-4">Transactions</div>
                  <div className="space-y-4">
                    {[1,2,3].map((i) => (
                      <div key={i} className="flex justify-between items-center">
                        <div className="w-8 h-8 rounded-full bg-slate-800" />
                        <div className="h-3 w-12 bg-slate-800 rounded" />
                      </div>
                    ))}
                  </div>
                </div>
             </div>
             <div className="mt-4 pb-2 flex items-center justify-center gap-2 text-slate-400 font-medium">
               <Smartphone className="w-4 h-4" /> Mobile App
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Start In Minutes</h2>
       </div>

       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
         <div className="hidden lg:block absolute top-[50%] left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0" />
         
         {[
           { step: "01", title: "Create Account", desc: "Sign up in seconds. No complex paperwork or branch visits." },
           { step: "02", title: "Connect Business", desc: "Link your bank accounts safely via open banking." },
           { step: "03", title: "Accept Payments", desc: "Drop our beautiful checkout into your app or website." },
           { step: "04", title: "Grow Confidently", desc: "Scale globally with out-of-the-box local compliance." },
         ].map((item, i) => (
           <div key={i} className="relative z-10 bg-slate-950 p-6 border border-slate-800 rounded-2xl text-center">
             <div className="text-4xl font-display font-bold text-slate-800 mb-4">{item.step}</div>
             <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
             <p className="text-slate-400 text-sm">{item.desc}</p>
           </div>
         ))}
       </div>
    </section>
  );
}
