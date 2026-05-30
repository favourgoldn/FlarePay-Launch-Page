import { useState } from "react";
import { ShieldAlert, Lock, Activity, ChevronDown } from "lucide-react";

export function Security() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Built With Security First</h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Bank-level encryption and continuous monitoring keep your business and customer data safe.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {[
          { icon: Lock, title: "End-to-End Encryption", desc: "AES-256 encryption at rest and TLS 1.3 in transit." },
          { icon: ShieldAlert, title: "Fraud Protection", desc: "Machine learning algorithms block fraud automatically." },
          { icon: Activity, title: "24/7 Monitoring", desc: "Dedicated SOC team monitoring active transactions." },
          { icon: Lock, title: "PCI Level 1", desc: "Highest level of certification in the payments industry." },
        ].map((item, i) => (
           <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center text-center">
             <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mb-4">
               <item.icon className="w-6 h-6 text-emerald-400" />
             </div>
             <h3 className="font-bold text-white mb-2">{item.title}</h3>
             <p className="text-sm text-slate-400">{item.desc}</p>
           </div>
        ))}
      </div>
    </section>
  );
}

const faqs = [
  { q: "How quickly can I start accepting payments?", a: "Most accounts are verified within minutes. Once verified, you can integrate our API or use payment links to start receiving funds immediately." },
  { q: "Are there any setup or monthly fees?", a: "No. FlarePay uses a simple pay-as-you-go model. You only pay a small flat percentage per transaction and absolutely zero hidden fees." },
  { q: "What countries and currencies do you support?", a: "We currently support payouts in 30+ countries and accept payments in over 130 currencies globally." },
  { q: "How does FlarePay prevent chargebacks?", a: "Our AI-driven fraud engine analyzes hundreds of signals to block fraudulent transactions before they happen, significantly reducing your chargeback rate." }
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-900/20 border-t border-slate-800">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all">
              <button 
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-semibold text-white">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-slate-400 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-800/80">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid md:grid-cols-4 gap-12 mb-16">
           <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 rounded bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-display font-bold text-sm leading-none">F</span>
                </div>
                <span className="text-lg font-display font-bold tracking-tight text-white">FlarePay</span>
             </div>
             <p className="text-slate-400 text-sm leading-relaxed mb-6">
               Faster payments. Smarter transactions. Built for the future of digital business.
             </p>
           </div>
           
           <div>
             <h4 className="text-white font-semibold mb-4">Product</h4>
             <ul className="space-y-3 text-sm text-slate-400">
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Global Payments</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Checkout</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Invoicing</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Pricing</a></li>
             </ul>
           </div>

           <div>
             <h4 className="text-white font-semibold mb-4">Developers</h4>
             <ul className="space-y-3 text-sm text-slate-400">
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">API Reference</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Status</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">GitHub</a></li>
             </ul>
           </div>

           <div>
             <h4 className="text-white font-semibold mb-4">Company</h4>
             <ul className="space-y-3 text-sm text-slate-400">
               <li><a href="#" className="hover:text-cyan-400 transition-colors">About</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Careers</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Blog</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
             </ul>
           </div>
         </div>
         
         <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
           <div>Â© {new Date().getFullYear()} FlarePay Inc. All rights reserved.</div>
           <div className="flex gap-6">
             <a href="#" className="hover:text-white">Privacy Policy</a>
             <a href="#" className="hover:text-white">Terms of Service</a>
           </div>
         </div>
       </div>
    </footer>
  );
}
