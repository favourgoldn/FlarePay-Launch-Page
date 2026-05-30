import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Star, Clock } from "lucide-react";

export function LaunchOffer() {
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 14, minutes: 25, seconds: 40 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="offer" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-gradient-to-br from-blue-900 to-fuchsia-900 rounded-[40px] p-8 md:p-16 text-center relative overflow-hidden border border-blue-500/50 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-400/20 blur-[100px] rounded-full" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-medium mb-6 backdrop-blur-md">
            Launch Week Exclusive
          </div>
          
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Get 3 Months Free + Zero <br className="hidden sm:block"/> Setup Fees
          </h2>
          
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Join during launch week and receive priority support, zero processing fees on your first $50k, and early access to beta features.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="w-24 h-24 bg-slate-950/40 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col items-center justify-center shadow-inner">
                <span className="text-3xl font-mono font-bold text-white">
                  {value.toString().padStart(2, '0')}
                </span>
                <span className="text-xs text-blue-200 uppercase tracking-wider mt-1">{unit}</span>
              </div>
            ))}
          </div>

          <a href="#cta" className="inline-flex bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 rounded-full font-bold text-lg items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-xl">
            Claim Your Offer <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const reviews = [
    { name: "Sarah Jenkins", role: "Founder, TechFlow", quote: "FlarePay cut our transaction fees by 40%. The API took our engineer literally one afternoon to implement." },
    { name: "Marcus Rossi", role: "CEO, StreamKit", quote: "The dashboard is beautiful and intuitive. We finally have a clear picture of our global real-time revenue." },
    { name: "Emily Chen", role: "Freelancer", quote: "No more waiting 5 days for international client payouts. FlarePay settles instantly. Life-changing." }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-900/30 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">What Early Users Are Saying</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative">
              <div className="flex gap-1 mb-6">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-lg text-slate-300 font-medium mb-8 leading-relaxed">"{r.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400" />
                <div>
                  <div className="text-white font-bold">{r.name}</div>
                  <div className="text-slate-400 text-sm">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section id="cta" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
          Ready to Transform The Way You Get Paid?
        </h2>
        <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
          Join thousands of modern businesses already scaling globally with FlarePay. Take 2 minutes to create your account.
        </p>
        
        <div className="max-w-md mx-auto">
          <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your work email" 
              className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-full px-6 py-4 text-white outline-none transition-colors"
            />
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white rounded-full px-6 py-4 font-bold text-lg transition-all shadow-lg shadow-blue-500/25">
              Get Early Access
            </button>
          </form>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> 2-Min Setup</span>
            <span className="flex items-center gap-1">No Credit Card Required</span>
          </div>
        </div>
      </div>
    </section>
  );
}
